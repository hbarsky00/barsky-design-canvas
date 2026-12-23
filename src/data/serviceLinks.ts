/**
 * Which service pages point at each other, and which case studies point at
 * services beyond the ones that claim them as proof. Hiram approved both sets
 * of pairings on 2026-12-23 (growth-backlog items 37 and 73).
 *
 * Kept apart from serviceContent.ts and servicesDetail.ts so a case study can
 * name a service without loading every service page's prose.
 * check-service-link-map.mjs fails the build if a path here stops resolving.
 */
export type ServicePath =
  | "/services/ai-product-design"
  | "/services/design-systems"
  | "/services/ux-strategy-research"
  | "/services/prototype-to-ship"
  | "/services/ux-ui-design"
  | "/services/mobile-app-design"
  | "/services/web-development";

export const SERVICE_NAMES: Record<ServicePath, string> = {
  "/services/ai-product-design": "AI Product Design",
  "/services/design-systems": "Design Systems",
  "/services/ux-strategy-research": "UX Strategy & Research",
  "/services/prototype-to-ship": "Prototype to Ship",
  "/services/ux-ui-design": "Product Design",
  "/services/mobile-app-design": "Mobile App Design",
  "/services/web-development": "Web Development",
};

/** One sentence: `before`, the linked service name, `after`. */
export interface ServiceReferral {
  before: string;
  to: ServicePath;
  after: string;
}

/** Where to go when the page you are on is close but not the right one. */
export const SERVICE_REFERRALS: Record<ServicePath, ServiceReferral[]> = {
  "/services/ux-ui-design": [
    { before: "If the design is settled and the build is what's missing, see ", to: "/services/web-development", after: "." },
    { before: "If people will mostly use it on a phone, see ", to: "/services/mobile-app-design", after: "." },
  ],
  "/services/mobile-app-design": [
    { before: "If you need the database and deploy pipeline behind it too, see ", to: "/services/web-development", after: "." },
    { before: "If the open question is the whole product and not only the phone experience, see ", to: "/services/ux-ui-design", after: "." },
  ],
  "/services/web-development": [
    { before: "For a first launch where the design is still open too, see ", to: "/services/prototype-to-ship", after: "." },
    { before: "If your screens keep drifting apart because the components have no owner, see ", to: "/services/design-systems", after: "." },
  ],
  "/services/ai-product-design": [
    { before: "If you have a prototype and need a product people can use, see ", to: "/services/prototype-to-ship", after: "." },
    { before: "If you are still deciding what to build, see ", to: "/services/ux-strategy-research", after: "." },
  ],
  "/services/design-systems": [
    { before: "If you need the product built and not only the system under it, see ", to: "/services/web-development", after: "." },
    { before: "If the product is still changing shape, see ", to: "/services/ux-ui-design", after: "." },
  ],
  "/services/ux-strategy-research": [
    { before: "If the decision is made and the interface needs designing, see ", to: "/services/ux-ui-design", after: "." },
    { before: "If the question is how an AI feature should behave, see ", to: "/services/ai-product-design", after: "." },
  ],
  "/services/prototype-to-ship": [
    { before: "For a product that already exists, see ", to: "/services/web-development", after: "." },
    { before: "If the hard part is how the AI behaves, see ", to: "/services/ai-product-design", after: "." },
  ],
};

/**
 * Case studies that no service lists in its `proof` array but that a service
 * page already shows under "Related work". Keyed by case-study slug.
 *
 * email-creation-ai is absent on purpose: it is a self-initiated concept, and
 * Hiram chose to leave it out.
 */
export const RELATED_SERVICES_BY_STUDY: Record<string, ServicePath[]> = {
  "catchbuddy": ["/services/mobile-app-design"],
  "business-management": [
    "/services/ux-ui-design",
    "/services/mobile-app-design",
    "/services/web-development",
  ],
};
