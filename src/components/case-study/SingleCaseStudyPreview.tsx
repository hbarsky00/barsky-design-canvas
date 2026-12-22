import React from "react";
import { imgDims } from "@/utils/imageDims";
import { srcSetFor } from "@/utils/responsiveImage";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { shouldShowPromoImpact } from "@/utils/promoCopy";
import { caseStudies, CaseStudy } from "@/data/homeCaseStudies";

interface SingleCaseStudyPreviewProps {
  currentProjectId: string;
}

const SingleCaseStudyPreview: React.FC<SingleCaseStudyPreviewProps> = ({ currentProjectId }) => {
  const isMobile = useIsMobile();

  /* Only ever recommend a study that has a page to land on. The old copy of
     this list included SplitTime, whose /project route 301s to the homepage,
     so "Related Case Study" sent readers off the site. */
  const readable = caseStudies.filter(
    (study) => study.hasDetail !== false && study.url.startsWith("/project/")
  );

  /* Hand-authored adjacency, because "the next one along" is not an answer to
     the question a reader has at the end of a case study. They have just
     decided he can think; what they are checking now is whether he has done
     THEIR kind of work. Sequential order answered HerbaLink -- a two-sided
     marketplace about trust between strangers -- with DAE Search, enterprise
     data discovery.

     Pairings are by the problem, not the industry.

     This used to be two closed cycles -- herbalink <-> catchbuddy, and
     dae-search -> business-management -> email-creation-ai -> dae-search --
     which measured (2026-12-01) as a reader landing cold on /project/herbalink
     from search being able to reach catchbuddy and then only herbalink again.
     Three of the five were unreachable by the on-page next step, and two of
     the five received an on-page link from exactly one page.

     It is now one ring over all five, so every study is reachable from every
     other. Backlog item 22, done 2026-12-04 on Hiram's "fix them all". The
     choice was this or showing two siblings per page; one ring keeps the
     section as spare as it was built to be.

     Three edges are the originals, unchanged. The two new ones replace the
     reciprocal of a 2-cycle and one duplicate enterprise hop, and each has a
     problem-level reason of its own rather than a graph-shaped one:

       herbalink -> catchbuddy             trust between strangers is the product
       catchbuddy -> dae-search            NEW. still trust as the product, one
                                           step over: trusting a stranger, then
                                           trusting a result
       dae-search -> business-management   enterprise internal tooling
       business-management -> email-creation-ai  workflow and approval gates
       email-creation-ai -> herbalink      NEW. both gate on verification before
                                           output counts -- regulated content
                                           approval, and credential checks that
                                           decide who may practise

     What it costs, stated plainly: catchbuddy no longer reaches herbalink in
     one hop (four, round the ring), and email-creation-ai -> dae-search
     ("large regulated org, complex data") is gone -- dae-search is still one
     hop from catchbuddy, which is where that reader now arrives from.

     Anything not listed falls back to the old sequential walk, so adding a
     case study never leaves a page with no next step. */
  const ADJACENT: Record<string, string> = {
    herbalink: "catchbuddy",
    catchbuddy: "dae-search",
    "dae-search": "business-management",
    "business-management": "email-creation-ai",
    "email-creation-ai": "herbalink",
  };

  const getRelatedCaseStudy = (currentId: string): CaseStudy | null => {
    const others = readable.filter((study) => study.id !== currentId);
    if (others.length === 0) return null;

    const preferred = others.find((study) => study.id === ADJACENT[currentId]);
    if (preferred) return preferred;

    const here = readable.findIndex((study) => study.id === currentId);
    return here === -1 ? others[0] : readable[(here + 1) % readable.length];
  };

  const relatedStudy = getRelatedCaseStudy(currentProjectId);
  const showImpact = relatedStudy
    ? shouldShowPromoImpact(relatedStudy.title, relatedStudy.description, relatedStudy.impact)
    : false;

  if (!relatedStudy) return null;

  /* The media is decorative here, and `aria-hidden` + `tabIndex={-1}` say so.
     Found 2026-12-03 walking Tab down /project/herbalink: stop 19 was
     `A "" 528x352` — a half-screen link announced as "link" with no name at
     all, because the video branch wraps a <video> and a <video> has no alt.
     Stop 20 was "View Case Study : CatchBuddy…", the named link to the same
     URL directly beneath it.
     So this is the blog card from 10071256 again: two links to one
     destination, one of them nameless. Same resolution — the named link is
     the control, the media is the picture beside it. The image branch had a
     name via its alt and still made a second, differently-named link to the
     same place, so both branches get the same treatment. Mouse users lose
     nothing: the whole card is still clickable through the named link, and
     the hover-play handlers stay on the <video>. */
  const renderMedia = () => {
    if (relatedStudy.video) {
      return (
        <Link to={relatedStudy.url} aria-hidden="true" tabIndex={-1} className="block h-full group">
          <div className="flex justify-center h-full cursor-pointer">
            <video 
              src={relatedStudy.video}
              poster={relatedStudy.images.primary}
              className="w-full h-auto object-cover object-top transition-transform duration-300 group-hover:scale-105"
              muted
              loop
              playsInline
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
                e.currentTarget.load();
              }}
            />
          </div>
        </Link>
      );
    }
    
    return (
      <Link to={relatedStudy.url} aria-hidden="true" tabIndex={-1} className="block h-full group">
        <div className="flex justify-center h-full cursor-pointer">
          <img {...imgDims(relatedStudy.images.primary)} 
            src={relatedStudy.images.primary} 
            /* Measured on /project/herbalink: 375 -> 335, 768 -> 705,
               1024 -> 493, 1440 -> 634. These two related-study cards were the
               last images on a case study with no srcset at all, still pulling
               their 1536px originals onto a phone. */
            srcSet={srcSetFor(relatedStudy.images.primary)}
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 50vw, 45vw"
            alt={relatedStudy.images.alt}
            className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        </div>
      </Link>
    );
  };

  return (
    <section 
      /* id removed 2026-11-17: StructuredCaseStudyLayout already wraps this in
         <section id="more-work">, so both elements carried the same id. Duplicate
         ids are invalid HTML, and getElementById silently resolved to the
         outer one anyway. The outer section is the anchor target. */
      className="section-snap scroll-mt-[calc(var(--header-height,64px)+1rem)] cs-card py-8 md:py-12"
      data-section="more-work"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Section header */}
        <div className="mb-4">
          <h2 className="text-section-title text-foreground font-display">
            More Work
          </h2>
        </div>

        {/* Content */}
        <div className="mt-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center"
          >
            {/* Image Section */}
            <div className="order-2 lg:order-1">
              <div className="relative bg-muted/20 rounded-xl overflow-hidden min-h-[200px] lg:min-h-[280px] flex items-center justify-center">
                {renderMedia()}
              </div>
            </div>

            {/* Content Section */}
            <div className="order-1 lg:order-2 space-y-4">
              {/* Eyebrow tags. Colour changed 2026-11-30 (evening): these were
                  `text-primary`, the exact blue this site uses for links, on text
                  prefixed with `#`. Hash-prefixed brand-blue words are the universal
                  shape of a tag link, and these are inert <span>s — measured on the
                  built page at cursor:auto, no href, three in a row. Same class of
                  defect as the hero's four dead rows (c149912e, this morning), one
                  component over. Muted keeps the kicker treatment the house rule
                  asks for and stops promising a tap.
                  Moved inside the card 2026-12-22: above the "More Work" heading they
                  read as tags for the case study just finished, not for this one. */}
              <div className="flex flex-wrap gap-2">
                {relatedStudy.tags.map((tag) => (
                  <span key={tag} className="text-eyebrow text-muted-foreground">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-subsection-title text-foreground leading-tight font-display">
                {relatedStudy.title}
              </h3>

              {/* Description */}
              <p className="text-base text-muted-foreground leading-relaxed">
                {relatedStudy.description}
              </p>

              {/* Impact Metrics */}
              {showImpact ? (
                <div className="text-impact-metric-sm">
                  {relatedStudy.impact}
                </div>
              ) : null}

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Button asChild variant="case-study" size="default">
                  <Link to={relatedStudy.url}>
                    View Case Study
                    <span className="sr-only">: {relatedStudy.title}</span>
                  </Link>
                </Button>
                {relatedStudy.liveUrl && (
                  <Button asChild variant="outline" size="default">
                    <a 
                      href={relatedStudy.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      View live
                      <span className="sr-only">: {relatedStudy.title} (opens in a new tab)</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SingleCaseStudyPreview;