/**
 * The five products that are live and openable, with the stack each was built
 * on. Lifted out of ShippedProductsSection on 2026-12-02 so the homepage is no
 * longer the only place that knows these URLs: the service pages cite the same
 * products as proof, and five URLs maintained in two files is how they drift.
 *
 * Every URL here returned HTTP 200 when it was last checked (2026-12-02).
 * Before adding a row, load the URL and screenshot it — the homepage renders
 * `/images/shipped/<slug>.webp` as a real 2x capture of that site, never a
 * mockup. Before citing a count of these anywhere, re-check they are all up.
 */
export interface ShippedProduct {
  slug: string;
  name: string;
  url: string;
  what: string;
  stack: string;
}

export const SHIPPED_PRODUCTS: ShippedProduct[] = [
  {
    slug: "herbalink",
    name: "HerbaLink",
    url: "https://herbalink.live",
    what: "Booking marketplace for certified herbalists, with a searchable herb library behind every recommendation.",
    stack: "React · Supabase · Stripe",
  },
  {
    slug: "catchbuddy",
    name: "CatchBuddy",
    url: "https://catchbuddy.fit",
    what: "Pickup sports meetups built around a trust layer — you know who you are meeting before you show up at the park.",
    stack: "React · Supabase · PWA",
  },
  {
    slug: "stips",
    name: "Stips",
    url: "https://stips.bet",
    what: "Prediction markets anyone can open. Buy Yes or No on a real-world event and the price moves as people trade.",
    stack: "React · Supabase · Edge Functions",
  },
  {
    slug: "ringrival",
    name: "Ring Rival",
    url: "https://ringrival.today",
    what: "Mobile boxing game with a career mode — timing-based combat, opponent AI, persistent rankings.",
    stack: "React · Canvas · TypeScript",
  },
  {
    slug: "firelion",
    name: "Fire Lion",
    url: "https://firelion.me",
    what: "Canvas arcade game. Hold to fly, spell words mid-flight to evolve, procedural obstacles.",
    stack: "React · Canvas · TypeScript",
  },
];

/**
 * servicesDetail.ts writes proof slugs in the case-study spelling
 * ("ring-rival"), this file uses the image/route spelling ("ringrival").
 * Compare with separators stripped rather than maintaining an alias table.
 */
export const getShippedProduct = (slug: string): ShippedProduct | undefined => {
  const key = slug.replace(/[-_]/g, "").toLowerCase();
  return SHIPPED_PRODUCTS.find((p) => p.slug.replace(/[-_]/g, "").toLowerCase() === key);
};
