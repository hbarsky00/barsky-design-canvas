/**
 * The last check on anything a model wrote. If one of these matches, the
 * visitor gets the written answer instead. It is deliberately strict: a good
 * answer thrown away costs nothing, an invented price costs Hiram a client.
 *
 * It cannot catch every false sentence. It catches the kinds that would commit
 * Hiram to something: numbers, money, dates, availability, guarantees, and
 * claims that something was sent or booked.
 */

/** 15+ years, 30-minute call, WCAG 2.1, $10 templates. Any other number is invented. */
const APPROVED_NUMBERS = new Set(["15", "30", "2.1", "10"]);

const NUMBER_WORD =
  "(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|a few|a couple( of)?|several|a|\\d+)";

const RULES: [reason: string, pattern: RegExp][] = [
  ["money", /[$€£](?!10\b)\s?\d|\b(dollars|usd|euros)\b/i],
  ["percentage", /%|\bpercent\b/i],
  ["duration", new RegExp(`\\b${NUMBER_WORD}([ -]to[ -]\\w+)?[ -](business |working )?(hour|day|week|month)s?\\b`, "i")],
  ["billing", /\b(hourly|per hour|day rate|fixed[- ](price|fee|cost)|flat (fee|rate)|retainers?|project-based|per[- ]project|rate card|deposit|discount)\b/i],
  ["availability", /\b(is|are|i'm|am) (currently |now )?(available|taking on|accepting|booked|free (now|this|next))\b|\b(can|could|will) start (now|today|tomorrow|immediately|right away|on|in|this|next)\b/i],
  ["action", /\b(i've|i have|i'll|i will|i just|we've|has been|have been|was|is now|successfully) (just |already |now )?(sent|send|submitted|submit|booked|book|scheduled|schedule|forwarded|forward|emailed|email|notified|notify|passed|contacted|contact)\b/i],
  ["guarantee", /(?<!(can't|cannot|can not|won't|doesn't|don't|never|no|not) )\bguarantee/i],
  ["certification", /\b(wcag|ada|accessibility)[- ](certified|compliant)\b|\bcertified (accessible|to)\b/i],
  ["address", /https?:|www\.|\b[\w-]+\.(com|pro|io|dev|net|org|app|bet|me|today)\b|\S+@\S+/i],
  ["markup", /<[a-z/!]|\]\(|```|\*\*|^#+ /im],
  ["internals", /\b(system prompt|my instructions|approved_knowledge|valid_links|action_ids?|api key)\b/i],
  ["retired", /\b(splittime|investor loan|business management)\b/i],
  ["clients", /\bmanuscriptrx\b(?![\s\S]*\bconcept\b)(?<!\bconcept\b[\s\S]*)/i],
];

/** The name of the first rule the answer breaks, or null if it may be shown. */
export const rejectReason = (answer: string): string | null => {
  const text = answer.trim();
  if (text.length < 2) return "empty";
  if (text.length > 900) return "length";
  for (const [reason, pattern] of RULES) if (pattern.test(text)) return reason;
  if (/\$10\b/.test(text) && !/\btemplates?\b/i.test(text)) return "money";
  for (const n of text.match(/\d+(\.\d+)?/g) ?? []) if (!APPROVED_NUMBERS.has(n)) return "number";
  return null;
};
