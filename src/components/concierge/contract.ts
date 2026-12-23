/**
 * What the concierge panel and its server function say to each other.
 *
 * Types only, so the server can import it without pulling in any UI, and the
 * browser bundle never contains the approved knowledge or the link inventory.
 */

export type ConciergeIntent =
  | "services"
  | "pricing"
  | "timeline"
  | "process"
  | "work"
  | "contact"
  | "partnership"
  | "other"
  | "unknown";

/** `ai`: a model wrote the answer. `guided`: it came from the written set. */
export type ConciergeMode = "ai" | "guided";

export type ConciergeAction =
  | {
      type: "link";
      id: string;
      label: string;
      /** A path on this site, or one of the live product addresses. */
      href: string;
      note?: string;
      image?: string;
    }
  | { type: "contact" | "book" | "handoff" | "close"; id: string; label: string };

export interface ConciergeTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ConciergeRequest {
  messages: ConciergeTurn[];
}

export interface ConciergeReply {
  answer: string;
  intent: ConciergeIntent;
  mode: ConciergeMode;
  actions: ConciergeAction[];
}

export const MAX_QUESTION = 600;
export const MAX_TURNS = 12;
