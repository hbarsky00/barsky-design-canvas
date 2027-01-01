import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openConcierge } from "@/components/concierge/openConcierge";
import type { ServicePageContent } from "@/data/serviceContent";
import type { ServicePath } from "@/data/serviceLinks";
import { SERVICES_HERO } from "@/data/services";
import RelatedWork from "./RelatedWork";
import ServiceReferrals from "./ServiceReferrals";

/**
 * Renders a long-form service page.
 *
 * The three pages this renders — now /services/{ux-ui-design,
 * mobile-app-design,web-development} — were an h1, one line, and three sections of a
 * single sentence each — 169 to 182 words, against an 800-word baseline for a
 * commercial landing page. This renders the real content, including the citable
 * answer passage and the internal links those pages never had.
 */
const ServiceDetail: React.FC<{ content: ServicePageContent; path: ServicePath }> = ({ content, path }) => (
  <div className="container mx-auto px-4 pb-16 pt-8 md:pb-20">
    {/* Left-aligned with a call to action since 2026-12-22. The header was
        centred over a left-aligned column, and the first link to /contact in the
        page body was its last element: about 4,700px down at 375. The other four
        service pages already open this way. */}
    <header className="max-w-3xl mx-auto pt-4 mb-12 md:pt-8">
      <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground lg:text-5xl">
        {content.title}
      </h1>
      <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-measure">{content.standfirst}</p>
      <Button asChild variant="brand" size="lg" className="mt-7">
        <Link to="/contact" onClick={openConcierge} aria-haspopup="dialog">
          {SERVICES_HERO.buttonText}
          <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
        </Link>
      </Button>
    </header>

    {/* The answer passage. Self-contained on purpose: this is the block an answer
        engine can quote without needing the rest of the page. */}
    <div className="max-w-3xl mx-auto mb-14">
      <p className="text-lg leading-relaxed text-foreground border-l-4 border-primary pl-6 py-2 max-w-measure">
        {content.answer}
      </p>
    </div>

    <div className="max-w-3xl mx-auto space-y-14">
      {content.sections.map((section) => (
        <section key={section.id} id={section.id}>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-5 text-foreground">{section.heading}</h2>
          <div className="space-y-4 max-w-measure">
            {section.body.map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">
                {para}
              </p>
            ))}
            {section.id === "who-its-for" && (
              <ServiceReferrals from={path} className="text-muted-foreground leading-relaxed" />
            )}
          </div>
          {section.bullets && (
            <ul className="mt-6 space-y-3">
              {section.bullets.map((b) => (
                <li key={b.label} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground font-semibold">{b.label}</strong> — {b.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section id="related-work">
        <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-5 text-foreground">Related work</h2>
        <RelatedWork items={content.work} />
      </section>

      <section id="related-reading">
        <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-5 text-foreground">Related reading</h2>
        <ul className="space-y-3">
          {content.reading.map((l) => (
            <li key={l.href} className="leading-relaxed">
              <Link to={l.href} className="text-primary font-semibold underline underline-offset-2 hover:text-primary/80">
                {l.label}
              </Link>
              <span className="text-muted-foreground"> — {l.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="next" className="border-t border-border pt-10">
        <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-4 text-foreground">Start with a call</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Tell me what you are building and what is in the way. If it is not a fit I will
          say so on the call, and if I know someone better suited I will point you at them.
        </p>
        <Button asChild variant="brand" size="lg">
          <Link to="/contact" className="flex items-center justify-center">
            Get in touch
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </div>
  </div>
);

export default ServiceDetail;
