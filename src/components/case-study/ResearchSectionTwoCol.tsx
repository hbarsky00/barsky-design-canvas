import React from "react";
import { motion } from "framer-motion";
import ProjectVideo from "../project/ProjectVideo";
import MaximizableImage from "../project/MaximizableImage";
import { imgDims, isWideBoard } from "@/utils/imageDims";
import { getAnnotationBlurbClasses, getResponsiveTruncatedText } from "@/utils/captionStyles";

interface EmergingTheme {
  eyebrow: string;
  insight: string;
  drove: string;
}

interface ResearchSection {
  subhead: string;
  blurb?: string;
  emergingThemes: EmergingTheme[];
  researchImage?: string;
  researchImageAlt?: string;
  // Must stay in step with ResearchSection in src/data/structuredCaseStudies.ts.
  // This copy omitted `caption`, so every authored research-image caption was
  // silently discarded — found 2026-12-03 by check-case-study-prose.ts.
  researchImages?: { src: string; alt: string; caption?: string; }[];
  researchVideo?: string;
}

interface ResearchSectionTwoColProps {
  researchSection: ResearchSection;
}

const ResearchSectionTwoCol: React.FC<ResearchSectionTwoColProps> = ({
  researchSection
}) => {
  
  // Consolidate all media items
  const allMedia = [
    ...(researchSection.researchImage ? [{ 
      src: researchSection.researchImage, 
      alt: researchSection.researchImageAlt || "Research image" 
    }] : []),
    ...(researchSection.researchImages || [])
  ].filter(Boolean);

  

  // `blurb` and an authored image caption were competing for one slot. blurb was
  // rendered ONLY as the caption on the first research image, so a caption written
  // on that image had nowhere to go — and this file's copy of the type omitted
  // `caption` entirely, so it was dropped without a word. Found 2026-12-03 by
  // check-case-study-prose.ts.
  //
  // Both are real content and neither may be lost: business-management's blurb is
  // the only place "47 small business owners" appears anywhere in that study, and
  // catchbuddy's is a distinct insight its subhead does not make. So blurb moves up
  // to a section lead exactly when the first image carries its own caption, and
  // otherwise stays where it has always been. Nothing duplicates, nothing drops,
  // and no image loses the caption it had.
  const firstHasOwnCaption = Boolean(allMedia[0]?.caption);
  const leadBlurb = firstHasOwnCaption ? researchSection.blurb : undefined;

  // Centred text is fine for a line or two. These intros run to several
  // paragraphs, and every other section sets its paragraphs from the left.
  const isLongIntro = (leadBlurb?.length ?? 0) + researchSection.subhead.length > 160;
  const introAlign = isLongIntro ? 'max-w-[65ch] mx-auto text-left' : 'content-rail-center';

  // Dynamic layout based on media count
  const hasMedia = allMedia.length > 0 || researchSection.researchVideo;
  const isSingleMedia = allMedia.length === 1 && !researchSection.researchVideo;
  
  
  // Grid column classes
  // The media column was 4/10 or 5/12 — 40-42% of the row. That is fine for a
  // single tall phone shot, but the 4-across-by-2-down composites are close to
  // square (2408x2506), so squeezing one into a side column rendered it at
  // ~420px and the screens inside became unreadable. Anything roughly square or
  // wider gets its own full-width row under the text instead of a narrow column.
  // Was a hand-maintained filename regex, which only knew about the files
  // someone had already been bitten by. The thing that actually makes an image
  // unreadable in a 40%-wide column is its shape and size, and both are already
  // measured in imageDimensions.json. Anything roughly square or wider that has
  // the pixels to fill the full rail gets its own row; a tall phone shot, or a
  // small image that would have to be upscaled to fill the rail, stays in the
  // column where it renders at or under its native width.
  const wideMedia = allMedia.some((m) => isWideBoard(m.src));
  const gridCols = !hasMedia || wideMedia ? 'grid-cols-1' :
                   isSingleMedia ? 'lg:grid-cols-10' : 'lg:grid-cols-12';
  const textCols = !hasMedia || wideMedia ? 'lg:col-span-full' :
                   isSingleMedia ? 'lg:col-span-6' : 'lg:col-span-7';
  const mediaCols = wideMedia ? 'lg:col-span-full w-full' :
                    isSingleMedia ? 'lg:col-span-4' : 'lg:col-span-5';

  const hasThemes = researchSection.emergingThemes.length > 0;
  // Stacked under the intro, the themes take the intro's measure, so both start
  // on the same edge. `ch` follows font size, hence the matching text size.
  const isStacked = !hasMedia || wideMedia;
  const themesRail = isStacked ? 'w-full max-w-[65ch] mx-auto text-lg md:text-xl' : 'content-rail-left';

  return (
    <motion.section
      /* id removed 2026-11-17: StructuredCaseStudyLayout already wraps this in
         <section id="research">, so both elements carried the same id. Duplicate
         ids are invalid HTML, and getElementById silently resolved to the
         outer one anyway. The outer section is the anchor target. */
      className="py-8 scroll-mt-[calc(var(--header-height,64px)+2rem)]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="section-container">
        {/* Header - Centered above grid */}
        <div className="text-center mb-8 sm:mb-10 md:mb-14">
          {/* `min-touch` removed 2026-11-30 (evening). It is a 44px
              min-width/min-height utility meant for things a thumb aims at,
              and this is a static label — it was the only `min-touch` left in
              src/, sitting on the one element in this header that cannot be
              tapped. The effect was a filled, rounded, 44px-tall pill that
              reads as a chip and does nothing. The pill itself stays: a single
              section eyebrow is allowed, a row of them is not. */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-eyebrow header-spacing">
            RESEARCH
          </div>
          <h2 className="text-section-title text-foreground font-display mb-4 content-rail-center">
            Gathering insights
          </h2>
          {leadBlurb && (
            <p className={`text-lg md:text-xl text-muted-foreground ${introAlign} mb-4 leading-relaxed`}>
              {leadBlurb}
            </p>
          )}
          <div className={`text-lg md:text-xl text-muted-foreground content-spacing ${introAlign} space-y-6`}>
            {researchSection.subhead.split('\n\n').map((section, index) => {
              const lines = section.split('\n');
              const header = lines[0];
              const content = lines.slice(1);

              /* A block after the first with no second line is a paragraph,
                 not a heading. CatchBuddy's is three sentences long and was
                 set as a bold centred <h3> eleven lines deep on a phone. */
              if (index > 0 && content.length === 0) {
                return (
                  <p key={index} className="leading-relaxed">{header}</p>
                );
              }

              return (
                <div key={index}>
                  <h3 className="font-bold text-foreground mb-3">{header}</h3>
                  {/* One paragraph per authored line: a quote and the answer
                      to it used to run together. */}
                  {content.length > 0 && (
                    <div className="space-y-3">
                      {content.map((line) => (
                        <p key={line} className="leading-relaxed">{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Grid */}
        <div className={`grid grid-cols-1 ${gridCols} gap-6 sm:gap-8 lg:gap-10 items-start`}>
          {/* Left column - Content. ManuscriptRx has no themes, and used to
              show the heading over an empty space. */}
          {hasThemes && (
          <div className={`${textCols} ${themesRail}`}>
            <h3 className="text-subsection-title text-foreground font-display mb-6 sm:mb-8">
              Emerging themes
            </h3>
            
            {/* Clean theme list */}
            <div className="space-y-6 sm:space-y-8">
              {researchSection.emergingThemes.map((theme, index) => (
                <motion.div
                  key={index}
                  className="border-l-2 border-primary/20 pl-4 sm:pl-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1,
                    ease: [0.4, 0, 0.2, 1]
                  }}
                  style={{ 
                    willChange: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'transform' 
                  }}
                >
                  <div className="text-xs font-semibold tracking-wide uppercase text-primary mb-2">
                    {theme.eyebrow}
                  </div>
                  <p className="text-foreground leading-relaxed mb-2 text-base max-w-measure">
                    {theme.insight}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    <span className="font-medium text-foreground">Drove:</span> {theme.drove}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          )}

          {/* Right column - Video or Images */}
          {hasMedia && (
            <div className={`${mediaCols} order-first lg:order-last`}>
              <motion.div
                className="lg:sticky lg:top-24"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Video Display */}
                {researchSection.researchVideo ? (
                  <ProjectVideo
                    src={researchSection.researchVideo}
                    title="Research Video"
                    className="w-full rounded-xl"
                  />
                ) : (
                  /* Maximizable Images Display */
                  <div className="flex flex-col gap-4">
                    {allMedia.map((image, index) => (
                      /* One wide board in the group sends the whole column
                         full-rail, so a small sibling would ride along and get
                         blown up past its own pixels — /project/crypto's 752px
                         competitive sheet at 1120px. Each figure stops at its
                         measured width instead, and centres in whatever room is
                         left. */
                      <div
                        key={index}
                        className="w-full mx-auto"
                        style={wideMedia ? { maxWidth: imgDims(image.src).width } : undefined}
                      >
                        <MaximizableImage
                          src={image.src}
                          alt={image.alt || `Research image ${index + 1}`}
                          caption={image.caption || (index === 0 && !firstHasOwnCaption ? researchSection.blurb : undefined)}
                          imageList={allMedia.map(img => img.src)}
                          currentIndex={index}
                          fit="contain"
                          className="shadow-elevated w-full glass-card layered-depth"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default ResearchSectionTwoCol;