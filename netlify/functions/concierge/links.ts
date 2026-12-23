import type { ConciergeAction } from "../../../src/components/concierge/contract.ts";

/**
 * Every place the concierge may send someone. The model picks ids from this
 * list and never writes an address, so a link that is not here cannot appear.
 *
 * Left out on purpose: Business Management (retired), Investor Loan and
 * SplitTime (hidden). __tests__/concierge/links.test.ts checks each path
 * against the sitemap and refuses those three.
 *
 * Live products last loaded 2026-12-23.
 */
export const LINKS = {
  services: { type: "link", label: "All services", href: "/services" },
  "ux-ui-design": { type: "link", label: "UX/UI design", href: "/services/ux-ui-design" },
  "mobile-app-design": {
    type: "link",
    label: "Mobile app design",
    href: "/services/mobile-app-design",
  },
  "web-development": { type: "link", label: "Web development", href: "/services/web-development" },
  "prototype-to-ship": {
    type: "link",
    label: "Prototype to ship",
    href: "/services/prototype-to-ship",
  },
  "ux-strategy-research": {
    type: "link",
    label: "UX strategy and research",
    href: "/services/ux-strategy-research",
  },
  "ai-product-design": {
    type: "link",
    label: "AI product design",
    href: "/services/ai-product-design",
  },
  "design-systems": { type: "link", label: "Design systems", href: "/services/design-systems" },
  "case-studies": { type: "link", label: "All case studies", href: "/#case-studies" },
  about: { type: "link", label: "About Hiram", href: "/about" },
  writing: { type: "link", label: "Writing", href: "/blog" },
  store: { type: "link", label: "Templates", href: "/store" },
  "one-person-or-a-team": {
    type: "link",
    label: "When one person should build your product, and when they shouldn't",
    href: "/blog/one-person-or-a-team",
  },
  "case-dae-search": {
    type: "link",
    label: "DAE Search",
    href: "/project/dae-search",
    note: "Enterprise data search, redesigned so people can trust a result",
    image: "/images/dae-search/hero-dashboard-700.webp",
  },
  "case-herbalink": {
    type: "link",
    label: "HerbaLink",
    href: "/project/herbalink",
    note: "Booking marketplace for certified herbalists",
    image: "/images/shipped/herbalink-700.webp",
  },
  "case-catchbuddy": {
    type: "link",
    label: "CatchBuddy",
    href: "/project/catchbuddy",
    note: "Pickup sports app, built around trust and safety",
    image: "/images/shipped/catchbuddy-700.webp",
  },
  "case-manuscriptrx": {
    type: "link",
    label: "ManuscriptRx",
    href: "/project/email-creation-ai",
    note: "Self-initiated concept: AI-assisted pharma email",
    image: "/images/email-creation-ai/hifi-flow-700.webp",
  },
  "live-stips": {
    type: "link",
    label: "Stips",
    href: "https://stips.bet",
    note: "Live product: play-money prediction markets",
    image: "/images/shipped/stips-700.webp",
  },
  "live-ringrival": {
    type: "link",
    label: "Ring Rival",
    href: "https://ringrival.today",
    note: "Live product: browser boxing game",
    image: "/images/shipped/ringrival-700.webp",
  },
  "live-firelion": {
    type: "link",
    label: "Fire Lion",
    href: "https://firelion.me",
    note: "Live product: browser arcade word game",
    image: "/images/shipped/firelion-700.webp",
  },
  contact: { type: "contact", label: "Contact page" },
  book: { type: "book", label: "Book a free 30-minute call" },
  handoff: { type: "handoff", label: "Write Hiram a brief" },
  close: { type: "close", label: "Keep exploring" },
} as const satisfies Record<string, Omit<Extract<ConciergeAction, { type: "link" }>, "id"> | { type: "contact" | "book" | "handoff" | "close"; label: string }>;

export type LinkId = keyof typeof LINKS;

export const isLinkId = (id: unknown): id is LinkId =>
  typeof id === "string" && Object.prototype.hasOwnProperty.call(LINKS, id);

/** Unknown ids and repeats are dropped, and at most two survive. */
export const resolveActions = (ids: readonly unknown[]): ConciergeAction[] =>
  [...new Set(ids)]
    .filter(isLinkId)
    .slice(0, 2)
    .map((id) => ({ id, ...LINKS[id] }) as ConciergeAction);
