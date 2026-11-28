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
const WorkWithMe: React.FC = () => (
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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
      <Link
        to="/contact"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-primary
                   px-5 py-3 font-medium text-white transition-colors hover:bg-primary-glow
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Tell me about the project
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <Link
        to="/services"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-5 py-3
                   font-medium text-primary transition-colors hover:text-primary-glow
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        See how I work
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </aside>
);

export default WorkWithMe;
