import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The end of a buyer-facing post.
 *
 * Measured 2026-11-28 across all 49 built post pages: 48 of 49 linked to no
 * /services page from inside <main>, and 0 of 49 linked to /contact from
 * inside <main>. Contact was reachable in the header and footer on every one
 * of them — so this is not a broken journey, it is a missing step. A reader
 * who finished a post was offered three more posts and nothing else, and the
 * posts are 49 of the site's 66 URLs.
 *
 * Deliberately NOT shown on the practice track. Those posts are written to
 * people who design and build for a living; a hire-me block under them is
 * aimed at the wrong reader. `builderPosts` already draws that line for the
 * /blog index, so the targeting costs nothing.
 *
 * No popup, no urgency, no social proof. Two links and the settled
 * positioning sentence.
 */
/**
 * The specific service a buyer-facing post leads to.
 *
 * Measured 2026-12-20 by crawling all 68 production pages and counting inbound
 * internal links per route. The seven commercial service pages are the most
 * under-linked pages on the site:
 *
 *   /services/mobile-app-design    1    (the /services hub, and nothing else)
 *   /services/ux-ui-design         1    (the /services hub, and nothing else)
 *   /services/ai-product-design    2
 *   /services/design-systems       2
 *   /services/ux-strategy-research 3
 *   /services/prototype-to-ship    6
 *   /services/web-development      6
 *
 * against 15 for the best-linked blog post and 67 for every header/footer
 * page. Not one of the 49 posts linked to any service page: this block sent
 * all 19 buyer-facing posts to the /services hub, so the hub absorbed every
 * link and the pages that name what Hiram sells got none.
 *
 * Only unambiguous matches are listed. A post whose subject does not map onto
 * exactly one service keeps the hub link, which is the honest destination when
 * the reader still has a choice to make. Six of nineteen qualify; the other
 * thirteen are deliberately absent, not overlooked.
 */
const SERVICE_BY_SLUG: Record<string, { to: string; label: string }> = {
  /* The post is the definition of the service. */
  'what-is-an-ai-first-product-designer': { to: '/services/ai-product-design', label: 'AI product design' },
  /* "Most AI features stall in the demo phase" — the service's own subject. */
  'designing-ai-first-products-that-ship': { to: '/services/ai-product-design', label: 'AI product design' },
  /* Cold start of a model-backed feature. */
  'built-product-without-real-data': { to: '/services/ai-product-design', label: 'AI product design' },
  /* Demo to shipped is the service, named. */
  'demo-works-shipping-is-different': { to: '/services/prototype-to-ship', label: 'Prototype to shipped v1' },
  /* Deciding what not to ship, to get a v1 out. */
  'scope-discipline-when-building-is-cheap': { to: '/services/prototype-to-ship', label: 'Prototype to shipped v1' },
  /* One person doing both halves — the page is titled "Research to Code". */
  'one-person-or-a-team': { to: '/services/ux-ui-design', label: 'Product design, research to code' },
};

const WorkWithMe: React.FC<{ slug?: string }> = ({ slug }) => {
  const service = (slug && SERVICE_BY_SLUG[slug]) || null;
  const secondary = service ?? { to: '/services', label: 'See how I work' };

  return (
  <aside
    aria-labelledby="work-with-me"
    className="not-prose mt-14 rounded-lg border border-gray-200 bg-gray-50 p-6 sm:p-8"
  >
    <h2 id="work-with-me" className="heading-card text-gray-900 mb-3 text-balance">
      Working on something like this?
    </h2>
    <p className="text-gray-700 leading-relaxed mb-6 max-w-2xl">
      I design and develop SaaS, web apps, mobile apps and internal tools —
      usually as one person doing both halves.
    </p>
    {/* Wraps as whole buttons. In one unwrapping row both labels broke in two
        inside the 508px article column, at every width from 640 up. */}
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
      <Link
        to="/contact"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 sm:whitespace-nowrap rounded-sm bg-primary
                   px-5 py-3 font-medium text-white transition-colors hover:bg-primary-glow
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Tell me about the project
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
      <Link
        to={secondary.to}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 sm:whitespace-nowrap rounded-sm px-5 py-3
                   font-medium text-primary transition-colors hover:text-primary-glow
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {secondary.label}
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    </div>
    </aside>
  );
};

export default WorkWithMe;
