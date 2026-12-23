import type { ConciergeAction, ConciergeMode, ConciergeReply, ConciergeTurn } from "./contract";

const ENDPOINT = "/api/concierge";
const TIMEOUT_MS = 20_000;

export type AskFailure = "busy" | "unavailable";

export class AskError extends Error {
  constructor(readonly reason: AskFailure) {
    super(reason);
  }
}

const LIVE_PRODUCTS = ["https://stips.bet", "https://ringrival.today", "https://firelion.me"];

/** The server already checks these. This is for a reply that did not come from it. */
const safeAction = (a: ConciergeAction): boolean => {
  if (a.type !== "link") return ["contact", "book", "handoff", "close"].includes(a.type);
  const onSite = /^\/(?![/\\])/.test(a.href);
  return (onSite || LIVE_PRODUCTS.includes(a.href)) && (!a.image || a.image.startsWith("/images/"));
};

export const askConcierge = async (
  messages: ConciergeTurn[],
  stop: AbortSignal,
): Promise<ConciergeReply> => {
  const timeout = new AbortController();
  const timer = window.setTimeout(() => timeout.abort(), TIMEOUT_MS);
  const forward = () => timeout.abort();
  stop.addEventListener("abort", forward);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: timeout.signal,
    });
    if (res.status === 429) throw new AskError("busy");
    if (!res.ok) throw new AskError("unavailable");
    const reply = (await res.json()) as ConciergeReply;
    if (typeof reply?.answer !== "string" || !Array.isArray(reply.actions)) {
      throw new AskError("unavailable");
    }
    return { ...reply, actions: reply.actions.filter(safeAction).slice(0, 2) };
  } catch (error) {
    throw error instanceof AskError ? error : new AskError("unavailable");
  } finally {
    window.clearTimeout(timer);
    stop.removeEventListener("abort", forward);
  }
};

/** Which disclosure to show. If this fails, the stricter AI wording is used. */
export const fetchMode = async (): Promise<ConciergeMode> => {
  try {
    const res = await fetch(ENDPOINT);
    const body = await res.json();
    return body?.mode === "guided" ? "guided" : "ai";
  } catch {
    return "ai";
  }
};
