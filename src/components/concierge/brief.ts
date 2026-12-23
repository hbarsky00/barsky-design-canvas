/**
 * The project brief a visitor can send to Hiram.
 *
 * It goes through the same two calls as the contact form: Netlify Forms stores
 * it, then notify-contact emails Hiram. Everything beyond name, email and
 * subject travels inside `message`, because Netlify drops fields that the
 * registered `contact` form does not declare.
 */

export interface Brief {
  name: string;
  email: string;
  project: string;
  stage: string;
  timeline: string;
  budget: string;
}

export type BriefErrors = Partial<Record<keyof Brief, string>>;

export const EMPTY_BRIEF: Brief = {
  name: "",
  email: "",
  project: "",
  stage: "",
  timeline: "",
  budget: "",
};

export const STAGES = ["Just an idea", "Designs or a spec", "A live product"];

export const checkBrief = (b: Brief): BriefErrors => {
  const errors: BriefErrors = {};
  if (b.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(b.email.trim())) {
    errors.email = "Enter an email address Hiram can reply to, like name@example.com.";
  }
  if (b.project.trim().length < 10) errors.project = "Add a sentence about what you need.";
  return errors;
};

/** Short, unambiguous when read aloud, and says nothing about the sender. */
export const newReference = () => {
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `BD-${Array.from(bytes, (b) => letters[b % letters.length]).join("")}`;
};

/** Exactly what is sent, and exactly what the review step shows. */
export const composeBrief = (b: Brief, reference: string, page: string) => ({
  name: b.name.trim(),
  email: b.email.trim(),
  subject: `Project brief ${reference}`,
  message: [
    b.project.trim(),
    [
      b.stage && `Stage: ${b.stage}`,
      b.timeline.trim() && `Timeline: ${b.timeline.trim()}`,
      b.budget.trim() && `Budget: ${b.budget.trim()}`,
    ]
      .filter(Boolean)
      .join("\n"),
    `Written with the website assistant on ${page}, then reviewed and sent by the visitor.\nReference: ${reference}`,
  ]
    .filter(Boolean)
    .join("\n\n"),
});

export type SendResult = "sent" | "failed" | "unknown";

/**
 * "sent" only when Netlify confirmed it stored the brief. A timeout is
 * "unknown", because the brief may have arrived; the reference is kept for the
 * next attempt so a repeat can be recognised.
 */
export const sendBrief = async (message: ReturnType<typeof composeBrief>): Promise<SendResult> => {
  const timeout = new AbortController();
  const timer = window.setTimeout(() => timeout.abort(), 20_000);
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "contact", "bot-field": "", ...message }).toString(),
      signal: timeout.signal,
    });
    if (!res.ok) return "failed";
  } catch {
    return timeout.signal.aborted ? "unknown" : "failed";
  } finally {
    window.clearTimeout(timer);
  }

  // Stored by now, so a failed email must not read as a failed send.
  fetch("/.netlify/functions/notify-contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  }).catch(() => console.error("brief stored, but the notification email failed"));
  return "sent";
};
