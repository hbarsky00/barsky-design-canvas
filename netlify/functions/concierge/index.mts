import type { Config, Context } from "@netlify/functions";
import {
  MAX_QUESTION,
  MAX_TURNS,
  type ConciergeMode,
  type ConciergeReply,
  type ConciergeTurn,
} from "../../../src/components/concierge/contract.ts";
import { guidedAnswer, precheck } from "./guided.ts";
import { rejectReason } from "./guard.ts";
import { resolveActions } from "./links.ts";
import { askModel, type ModelSettings } from "./model.ts";

/**
 * /api/concierge: answers one visitor question. See docs/concierge-playbook.md.
 *
 * Stateless. Nothing a visitor types is stored or logged, and this function
 * cannot send anything to Hiram; the handoff form does that from the browser
 * once the visitor confirms.
 */

const ORIGINS = new Set(["https://barskydesign.pro", "https://www.barskydesign.pro"]);
const MAX_BODY = 16 * 1024;
const MAX_ANSWER = 1200;
const PER_MINUTE = 20;

const env = (name: string): string | undefined => Netlify.env.get(name)?.trim() || undefined;

/** AI is off until every one of these is set. There is no default model. */
const modelSettings = (): ModelSettings | null => {
  const apiKey = env("ANTHROPIC_API_KEY");
  const model = env("CONCIERGE_MODEL");
  const prompt = env("CONCIERGE_PROMPT");
  return env("CONCIERGE_AI_ENABLED") === "true" && apiKey && model && prompt
    ? { apiKey, model, prompt }
    : null;
};

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });

/**
 * Both limits live in one instance's memory, so they are a backstop: the
 * platform's rateLimit rule below and a spend limit at the provider are what
 * actually bound the cost.
 */
const recent = new Map<string, number[]>();
const tooMany = (ip: string, now: number) => {
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > PER_MINUTE;
};

let aiDay = "";
let aiCount = 0;
const aiAllowanceLeft = (now: number) => {
  const day = new Date(now).toISOString().slice(0, 10);
  if (day !== aiDay) [aiDay, aiCount] = [day, 0];
  const limit = Number(env("CONCIERGE_DAILY_AI_LIMIT") ?? 200);
  return aiCount++ < (Number.isFinite(limit) ? limit : 200);
};

const sameSite = (req: Request) => {
  const origin = req.headers.get("origin");
  return !!origin && (ORIGINS.has(origin) || origin === new URL(req.url).origin);
};

const readTurns = (body: unknown): ConciergeTurn[] | null => {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > MAX_TURNS) return null;
  const turns: ConciergeTurn[] = [];
  for (const m of messages) {
    const role = m?.role;
    if ((role !== "user" && role !== "assistant") || typeof m.content !== "string") return null;
    const content = m.content.trim();
    if (!content || content.length > (role === "user" ? MAX_QUESTION : MAX_ANSWER)) return null;
    turns.push({ role, content });
  }
  return turns[turns.length - 1].role === "user" ? turns : null;
};

export default async (req: Request, context: Context) => {
  if (env("CONCIERGE_DISABLED") === "true") return json(503, { error: "unavailable" });

  const settings = modelSettings();
  if (req.method === "GET") {
    return json(200, { mode: (settings ? "ai" : "guided") satisfies ConciergeMode });
  }
  if (req.method !== "POST") return json(405, { error: "method" }, { Allow: "GET, POST" });
  if (!sameSite(req)) return json(403, { error: "origin" });
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "content-type" });
  }

  const started = Date.now();
  if (tooMany(context.ip ?? "unknown", started)) {
    return json(429, { error: "rate" }, { "Retry-After": "60" });
  }

  const raw = await req.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY) return json(413, { error: "size" });
  let turns: ConciergeTurn[] | null = null;
  try {
    turns = readTurns(JSON.parse(raw));
  } catch {
    // Malformed JSON gets the same 400 as a malformed request.
  }
  if (!turns) return json(400, { error: "request" });

  // Every user turn is checked: a card number three questions ago would
  // otherwise still travel to the provider with the history.
  const safe = turns.filter((t) => t.role === "assistant" || !precheck(t.content));
  const stopped = safe[safe.length - 1] !== turns[turns.length - 1];

  let outcome = "guided";
  let reply: ConciergeReply | null = null;
  if (settings && !stopped && aiAllowanceLeft(started)) {
    try {
      const written = await askModel(safe, settings);
      const reason = written ? rejectReason(written.answer) : "unusable";
      outcome = reason ? `rejected:${reason}` : "ai";
      if (written && !reason) {
        reply = {
          answer: written.answer,
          intent: written.intent,
          mode: "ai",
          actions: resolveActions(written.actions),
        };
      }
    } catch (error) {
      // The name only. Provider errors can quote the request back.
      outcome = `error:${(error as Error)?.name ?? "unknown"}`;
    }
  }
  if (!reply) {
    const { answer, intent, actions } = guidedAnswer(turns);
    reply = { answer, intent, mode: "guided", actions: resolveActions(actions) };
  }

  console.log(
    JSON.stringify({ concierge: outcome, intent: reply.intent, ms: Date.now() - started }),
  );
  return json(200, reply);
};

export const config: Config = {
  path: "/api/concierge",
  // Literals only: Netlify reads this without running the file, and silently
  // drops the rule if it finds a variable here. Keep in step with PER_MINUTE.
  rateLimit: { windowSize: 60, windowLimit: 20, aggregateBy: ["ip", "domain"] },
};
