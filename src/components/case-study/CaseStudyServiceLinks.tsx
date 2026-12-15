import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { servicesProvenBy } from "@/data/servicesDetail";

/**
 * The step that was missing at the end of a case study.
 *
 * Measured 2026-12-14 on the build that ships: 0 of 5 live case studies linked
 * to any `/services` page. The service pages have pointed at the case studies
 * as proof since they were ported; nothing pointed back. See
 * `servicesProvenBy` for the measurement and why this inverts existing data
 * instead of inventing a mapping.
 *
 * Additive only — it renders after the work, alongside "More work", and
 * removes nothing. Follows `WorkWithMe`: a quiet aside, 44px targets, no
 * popup, no urgency, no invented social proof.
 *
 * Renders nothing when the study is in no service's `proof` array, which is
 * the honest outcome for a study this site has not already called evidence
 * for a named service.
 */
const CaseStudyServiceLinks: React.FC<{ caseStudySlug: string }> = ({ caseStudySlug }) => {
  const proven = servicesProvenBy(caseStudySlug);
  if (proven.length === 0) return null;

  return (
    <aside
      aria-labelledby="case-study-services"
      className="not-prose mb-12 rounded-lg border border-gray-200 bg-gray-50 p-6 sm:p-8"
    >
      <h2 id="case-study-services" className="heading-card text-gray-900 mb-3 text-balance">
        {proven.length === 1 ? "The engagement behind this work" : "The engagements behind this work"}
      </h2>
      <p className="text-gray-700 leading-relaxed mb-6 max-w-2xl">
        {proven.length === 1
          ? "This project is listed as proof on one service page. It explains how the work runs, what it includes, and who it is not for."
          : "This project is listed as proof on the service pages below. Each explains how that work runs, what it includes, and who it is not for."}
      </p>
      <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
        {proven.map((service) => (
          <li key={service.slug}>
            <Link
              to={`/services/${service.slug}`}
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-sm border sm:inline-flex sm:w-auto
                         border-gray-300 bg-white px-5 py-3 font-medium text-primary transition-colors
                         hover:border-primary hover:text-primary-glow
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {service.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CaseStudyServiceLinks;
