/**
 * The scenes the homepage hero rotates through, in order.
 *
 * Every image is a screen already published in the case study it links to. The
 * first scene is the one served in the HTML; the others load afterwards.
 *
 * Captions say what the product is and nothing else. No results or client
 * names here: ManuscriptRx is a self-initiated concept and has to say so, and
 * the rest would be a claim with no room beside it for its source.
 */
export interface HeroShot {
  src: string;
  alt: string;
  name: string;
  kind: string;
  to: string;
}

export interface HeroScene {
  id: string;
  /** Selector label. Four share a 280px row on the smallest phone. */
  label: string;
  /** Front to back in reading order. An untitled second shot is supporting art. */
  shots: [HeroShot, HeroShot?];
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: "live-products",
    label: "Live apps",
    shots: [
      {
        src: "/images/catchbuddy/hero-phone.webp",
        alt: "CatchBuddy phone app: nearby pickup games at Riverside Park, Maplewood Courts and Lincoln Park, each showing how many players are going",
        name: "CatchBuddy",
        kind: "Sports Meetup App",
        to: "/project/catchbuddy",
      },
      {
        src: "/images/herbalink/hero-desktop.webp",
        alt: "HerbaLink web app: the home screen for finding a certified herbalist, with the herb field guide alongside",
        name: "HerbaLink",
        kind: "Healthcare Marketplace",
        to: "/project/herbalink",
      },
    ],
  },
  {
    id: "enterprise-search",
    label: "Enterprise",
    shots: [
      {
        src: "/images/dae-search/hero-dashboard.webp",
        alt: "DAE Digital Asset Explorer dashboard: a search for Diabetes returning recommended SNOMED condition terms",
        name: "DAE Search",
        kind: "Enterprise Data Discovery",
        to: "/project/dae-search",
      },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    shots: [
      {
        src: "/images/business-management/v2/overview.webp",
        alt: "QuickFlow Operations dashboard: today's sales against the daily target, total revenue, orders delivered and active customers, over a weekly sales chart",
        name: "QuickFlow",
        kind: "Business Operations Platform",
        to: "/project/business-management",
      },
      {
        src: "/images/business-management/v2/orders.webp",
        alt: "QuickFlow order management: order totals above a recent-orders table with customer, items, total and status",
        name: "QuickFlow",
        kind: "Business Operations Platform",
        to: "/project/business-management",
      },
    ],
  },
  {
    id: "regulated-ai",
    label: "Pharma AI",
    shots: [
      {
        src: "/images/email-creation-ai/hifi-screens-centre.webp",
        alt: "ManuscriptRx concept: the email composer, with the draft, formatting tools and a send button",
        name: "ManuscriptRx",
        kind: "Self-initiated Concept",
        to: "/project/email-creation-ai",
      },
    ],
  },
];
