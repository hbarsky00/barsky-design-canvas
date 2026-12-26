import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageSquareText } from "lucide-react";
import { openConcierge } from "@/components/concierge/openConcierge";
import { Button } from "@/components/ui/button";
import { Service } from "@/data/servicesDetail";
import { getStructuredCaseStudy } from "@/data/structuredCaseStudies?list";
import { getShippedProduct } from "@/data/shippedProducts";
import type { ServicePath } from "@/data/serviceLinks";
import ServiceReferrals from "./ServiceReferrals";

/**
 * The long-form service page carried over from barsky.design.
 *
 * It is a different shape from the existing ServiceDetail component, which
 * renders the three ServiceDetail pages (ux-ui-design, mobile-app-design,
 * web-development) — this one has a definition, the
 * problem, what's included, the process, proof, FAQs, the engagement shape and
 * an honest "not for". Rather than flatten that into the older component and
 * lose two thirds of it, it gets its own renderer.
 */

/**
 * The source lists proof by case-study slug, and several of those studies
 * (nudgeme, stips, roicalc, ring-rival) were retired on this site — their
 * /project routes 301 to the homepage. Linking at them would ship dead links,
 * so proof never points at a retired study.
 *
 * It used to stop there and drop them. Measured 2026-12-02, that meant
 * /services/prototype-to-ship — the page that exists to answer "a designer
 * who also ships the code" — listed four pieces of proof and rendered one,
 * while its own FAQ told the reader to "ask for a URL you can open, not a
 * screenshot" and then offered no URL.
 *
 * Two of the dropped slugs are not missing evidence; they are evidence in a
 * different shape. Stips and Ring Rival have no case study here but are live
 * products, and a running product a buyer can open is a better answer to "do
 * you actually ship" than a write-up about one. A proof slug now resolves in
 * order: the case study if it survives here, else the live product, else
 * nothing. Nothing is substituted in.
 *
 * `nudgeme` and `roicalc` used to sit in two of those arrays resolving to
 * neither, so prototype-to-ship listed four pieces of proof and rendered
 * three. They were removed from the data on 2026-12-04 (backlog item 43)
 * rather than left for the resolver to swallow: a slug that reads as live
 * and is not is how the next person adding a service page inherits a bug.
 * The fallthrough stays, because it is what makes a retired study safe.
 *
 * All five product URLs were verified HTTP 200 on 2026-12-02. Re-check before
 * trusting this to keep pointing somewhere real.
 */
type ProofItem = {
  slug: string;
  title: string;
  description: string;
  /** Present only for a live product; absent for a case study. */
  url?: string;
};

const liveProof = (slugs: string[]): ProofItem[] =>
  slugs.flatMap((slug) => {
    const study = getStructuredCaseStudy(slug);
    if (study) {
      return [{ slug, title: study.title, description: study.description }];
    }
    const product = getShippedProduct(slug);
    if (product) {
      return [{
        slug,
        title: product.name,
        description: `${product.what} Built with ${product.stack}.`,
        url: product.url,
      }];
    }
    return [];
  });

const ServiceLongform: React.FC<{ service: Service }> = ({ service }) => {
  const proof = liveProof(service.proof);

  return (
    <article className="pb-20">
      {/* Lede */}
      <header className="bg-gradient-to-b from-slate-50 via-white to-white">
        {/* max-w-3xl, matching the body column below. It was max-w-4xl until
            2026-12-03, which hung the H1, the chips and the primary CTA 64px
            left of every section under them at >=1280px. Measured on
            production; invisible at <=768, where both clamp to the viewport. */}
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 sm:py-20">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
            Services
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 lg:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{service.blurb}</p>

          <ul className="mt-7 flex flex-wrap gap-2">
            {service.points.map((point) => (
              <li
                key={point}
                className="rounded-full border border-slate-900/10 bg-white px-3 py-1.5 text-sm text-slate-700"
              >
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button asChild variant="brand" size="lg">
              <Link to="/contact" onClick={openConcierge} aria-haspopup="dialog">
                Start a conversation
                <MessageSquareText className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        {/* The definition is written to stand alone if an answer engine lifts
            it, so it is the first prose on the page and is not buried. */}
        <section className="mb-6 mt-10 border-l-4 border-primary py-2 pl-6">
          <p className="text-lg leading-relaxed text-slate-800">{service.definition}</p>
        </section>

        <section className="py-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            When this is the problem
          </h2>
          <ul className="mt-5 space-y-3">
            {service.problem.map((line) => (
              <li key={line} className="flex gap-3 text-slate-600">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            What it includes
          </h2>
          <dl className="mt-5 space-y-5">
            {service.includes.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-900/10 bg-white p-5">
                <dt className="font-medium text-slate-900">{item.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-600">{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="py-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            How it runs
          </h2>
          <ol className="mt-5 space-y-5">
            {service.process.map((item, i) => (
              <li key={item.step} className="flex gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-slate-900">{item.step}</p>
                  <p className="mt-1 leading-relaxed text-slate-600">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {proof.length > 0 && (
          <section className="py-8">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
              Where this shows up in the work
            </h2>
            <ul className="mt-5 space-y-3">
              {proof.map((item) => {
                const cardClass =
                  "group flex items-start gap-3 rounded-xl border border-slate-900/10 bg-white p-5 transition-colors hover:border-primary/40";
                // Live products open in a new tab, so they carry the same arrow as
                // "Open the live product" on the sibling service pages.
                const Arrow = item.url ? ArrowUpRight : ArrowRight;
                const body = (
                  <>
                    <span className="flex-1">
                      <span className="block font-medium text-slate-900 group-hover:text-primary">
                        {item.title}
                        {/* The space is load-bearing: without a text node
                            between the two, the computed accessible name came
                            out "StipsLIVE". Measured 2026-12-02. */}
                        {item.url && " "}
                        {item.url && (
                          <span className="ml-2 align-middle rounded-full border border-primary/30 bg-primary/5 px-2 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-primary">
                            Live
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </span>
                    </span>
                    <Arrow
                      className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </>
                );

                return (
                  <li key={item.slug}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClass}
                      >
                        {body}
                        {/* No aria-label here, deliberately: one would replace
                            the whole card as the accessible name and swallow
                            this warning — the exact defect fixed in
                            ProjectActionsCompact on 2026-12-02. */}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link to={`/project/${item.slug}`} className={cardClass}>
                        {body}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section className="py-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            What an engagement looks like
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600 max-w-measure">{service.shape}</p>
          {/* Saying who this is not for stops bad-fit calls before they book —
              that is the whole reason the field exists, so it is not buried. */}
          <div className="mt-5 space-y-3 rounded-xl border border-amber-200 bg-amber-50/60 p-5 leading-relaxed text-slate-700">
            {service.notFor.split("\n\n").map((reason, i) => (
              <p key={reason}>
                {i === 0 && <span className="font-medium text-slate-900">Not for: </span>}
                {reason}
              </p>
            ))}
            <ServiceReferrals from={`/services/${service.slug}` as ServicePath} />
          </div>
        </section>

        {service.faqs.length > 0 && (
          <section className="py-8">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
              Questions
            </h2>
            <dl className="mt-5 space-y-6">
              {service.faqs.map((faq) => (
                <div key={faq.q}>
                  <dt className="font-medium text-slate-900">{faq.q}</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate-600 max-w-measure">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="mt-6 rounded-2xl bg-slate-900 p-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Think this is the one you need?
          </h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-white/70">
            Tell me what you are building and where it is stuck. I will tell you
            whether this is the right engagement, or which one is.
          </p>
          <Button asChild variant="elevated" size="lg" className="mt-6">
            <Link to="/contact">
              Get in touch
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </div>
    </article>
  );
};

export default ServiceLongform;
