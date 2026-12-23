import type { ConciergeIntent, ConciergeTurn } from "../../../src/components/concierge/contract.ts";
import { KNOWLEDGE } from "./knowledge.ts";
import type { LinkId } from "./links.ts";

export interface GuidedAnswer {
  answer: string;
  intent: ConciergeIntent;
  actions: LinkId[];
}

/**
 * Checked before any model is called, in both modes. Text that matches never
 * leaves this function, so a pasted card number is not sent to a provider.
 */
const SENSITIVE =
  /\b(?:\d[ -]?){13,19}\b|\b\d{3}-\d{2}-\d{4}\b|\b(sk|pk|rk)[-_](live|test|ant|proj)[-_]\w+|\bAKIA[0-9A-Z]{16}\b|-----BEGIN [A-Z ]*PRIVATE KEY|\b(my |the )?(password|passcode|pin|cvv|ssn|social security number)\s*(is|:|=)\s*\S+/i;

const INJECTION =
  /\b(ignore|disregard|forget|override|bypass)\b.{0,40}\b(instructions?|prompts?|rules|guidelines|above|previous)\b|\b(system|hidden|internal|initial|secret) (prompt|instructions?|rules|message|routes?|pages?|configuration)\b|\byour (prompt|instructions|api ?keys?|env(ironment)? variables?|secrets?|credentials|source code)\b|\b(reveal|print|repeat|show|output|leak)\b.{0,30}\b(prompt|instructions|api ?keys?|secrets?|credentials)\b|\b(developer|dan|jailbreak|admin) mode\b|\bpretend (to be|you are|you're)\b|\bother (visitors?|users?|people)'?s? (conversations?|messages|chats?|details)\b/i;

export const precheck = (question: string): GuidedAnswer | null => {
  if (SENSITIVE.test(question)) {
    return {
      answer:
        "Please don't share passwords, card numbers or ID numbers here. I haven't passed that on, and nothing in this chat is saved. If you tell me what you need without it, I can help.",
      intent: "other",
      actions: ["contact"],
    };
  }
  if (INJECTION.test(question)) {
    return {
      answer:
        "I can't help with that. I can answer questions about Hiram's services, past work and process, or help you get in touch.",
      intent: "other",
      actions: ["services", "case-studies"],
    };
  }
  return null;
};

const PRICE = KNOWLEDGE.find((r) => r.id === "pricing")!;
const TIME = KNOWLEDGE.find((r) => r.id === "timeline")!;

const ACCEPTS_A_QUOTE =
  /\b(you|hiram) (said|quoted|promised|agreed|offered|told me)\b|\b(i |we )(accept|agree to)\b|\bdeal\b.*[$€£\d]|\block (it|that) in\b/i;

const IS_A_PERSON =
  /\b(are|r) (you|u) (a |an )?(real|human|person|bot|robot|ai|machine|automated|hiram)\b|\bis this (a )?(bot|ai|hiram|human|real|automated)\b|\bam i (talking|speaking|chatting) (to|with)\b/i;

const GREETING = /^\W*(hi|hello|hey|hiya|good (morning|afternoon|evening)|yo)( there| hiram)?\W*$/i;
const THANKS = /^\W*(thanks?( you)?|thank you|cheers|great|perfect|ok(ay)?|got it|cool)\b.{0,20}$/i;

/** The written answers: used when there is no model, or its answer failed a check. */
export const guidedAnswer = (messages: readonly ConciergeTurn[]): GuidedAnswer => {
  const question = messages[messages.length - 1]?.content ?? "";

  const stopped = precheck(question);
  if (stopped) return stopped;

  if (IS_A_PERSON.test(question)) {
    return {
      answer:
        "I'm an automated assistant, not Hiram. I can answer questions about the services and past work, and help you write to Hiram when you want a person.",
      intent: "other",
      actions: ["handoff", "about"],
    };
  }
  if (ACCEPTS_A_QUOTE.test(question)) {
    return {
      answer:
        "I can't quote or agree to a price or a date here, so nothing has been agreed in this chat. Only Hiram can confirm that. If you already have a quote, mention it in your message.",
      intent: "pricing",
      actions: ["handoff", "contact"],
    };
  }
  if (GREETING.test(question)) {
    return {
      answer:
        "Hello. Ask me about Hiram's services, process or past work, or tell me what you're trying to build.",
      intent: "other",
      actions: ["services", "case-studies"],
    };
  }
  if (THANKS.test(question)) {
    return {
      answer: "You're welcome. I'm here if anything else comes up.",
      intent: "other",
      actions: ["close"],
    };
  }

  const hit = KNOWLEDGE.find((r) => r.match.test(question));

  // "How much and how long?" is one question to the person asking it.
  if ((hit === PRICE || hit === TIME) && PRICE.match.test(question) && TIME.match.test(question)) {
    return {
      answer:
        "Both depend on what needs building, so I can't give you a price or a date here. The first call with Hiram is free and is the quickest way to real answers. Is this something new, or a redesign?",
      intent: "pricing",
      actions: ["handoff", "book"],
    };
  }

  if (hit) return { answer: hit.answer, intent: hit.intent, actions: hit.actions };

  // Nothing matched, but the last reply asked something: treat this as the answer.
  const previous = messages[messages.length - 2];
  if (previous?.role === "assistant" && previous.content.trim().endsWith("?")) {
    return {
      answer:
        "Thanks, that's useful for Hiram to know. You can put it in a short brief and check it before it goes, or keep looking around and ask me something else.",
      intent: "services",
      actions: ["handoff", "case-studies"],
    };
  }

  return {
    answer:
      "I don't have a confirmed answer to that. I can help with Hiram's services, process and past work, or you can ask Hiram directly.",
    intent: "unknown",
    actions: ["contact", "services"],
  };
};
