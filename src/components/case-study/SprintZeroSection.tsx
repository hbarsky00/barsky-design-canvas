import React from "react";
import { motion } from "framer-motion";
import MaximizableImage from "@/components/project/MaximizableImage";
import AnnotatedImage from "@/components/case-study/AnnotatedImage";
import { ImageAnnotation } from "@/data/structuredCaseStudies";
import { isWideBoard } from "@/utils/imageDims";

interface SprintZeroSectionProps {
  eyebrow: string;
  title: string;
  workshopKickoff: string;
  explorations: string;
  decisionPoint: string;
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
    annotations?: ImageAnnotation[];
  }>;
}

const SprintZeroSection: React.FC<SprintZeroSectionProps> = ({
  eyebrow,
  title,
  workshopKickoff,
  explorations,
  decisionPoint,
  images
}) => {
  // A full-bleed board (a research summary sheet, a six-up wireframe row) is
  // illegible at the 50% width this section's split gives an image, so the row
  // stacks instead: text across the rail, then the board across the rail.
  const rowCols = (i: number) =>
    isWideBoard(images?.[i]?.src) ? "md:col-span-full" : "md:col-span-6";

  // The *board* wants the whole rail. The paragraph beside it does not, and it
  // was inheriting the same span: measured at 1440 on /project/dae-search and
  // /project/business-management, prose in a stacked row ran 1120px wide —
  // about 118 characters per line, against 80-87 everywhere else on this site
  // (the blog sits at 87, the other three case studies at 81-83) and against
  // the 45-80 a reader can track without losing their place. Capping the text
  // column only, so the stacked board is untouched.
  //
  // A row with no image takes the same span: /project/herbalink has no second
  // board, and at 768 its decision wrapped into 288px beside empty space.
  //
  // Stacked text is centred under the centred title and board, as in the other
  // sections. text-lg makes the ch measure here match the paragraph's own.
  const rowText = (i: number) =>
    !images?.[i] || isWideBoard(images[i].src)
      ? "md:col-span-full mx-auto w-full max-w-measure text-lg"
      : "md:col-span-6";

  return (
    <section 
      id="sprint-zero" 
      data-section="sprint-zero" 
      aria-labelledby="sprint-zero-heading" 
      className="section-snap py-6 md:py-12 scroll-mt-[calc(var(--header-height,64px)+1rem)]"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-4 md:space-y-8"
        >
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-eyebrow text-blue-700 header-spacing">
              {eyebrow}
            </div>
            <h2 id="sprint-zero-heading" className="text-section-title font-display content-rail-center">
              {title}
            </h2>
          </div>

          {/* Row 1 - Initial Concepts & Sketches (50% image left, 50% text right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-6 md:mb-12">
            {/* Image - 50% on desktop */}
            <div className={rowCols(0)}>
              {images && images[0] && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  {images[0].annotations && images[0].annotations.length > 0 ? (
                    <AnnotatedImage
                      src={images[0].src}
                      alt={images[0].alt}
                      annotations={images[0].annotations}
                      className="w-full rounded-lg"
                    />
                  ) : (
                    <MaximizableImage
                      src={images[0].src}
                      alt={images[0].alt}
                      caption={images[0].caption}
                      fit="contain"
                      className="w-full rounded-lg"
                    />
                  )}
                </motion.div>
              )}
            </div>
            
            {/* Text - 50% on desktop */}
            <div className={`${rowText(0)} flex flex-col justify-center`}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold text-foreground font-display mb-4">Exploration: Initial Concepts & Sketches</h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-measure">
                  {explorations}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Row 2 - Decision Point (50% text left, 50% image right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Text - 50% on desktop */}
            <div className={`${rowText(1)} flex flex-col justify-center order-2 md:order-1`}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl font-semibold text-foreground font-display mb-4">Decision Point</h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-measure">
                  {decisionPoint}
                </p>
              </motion.div>
            </div>
            
            {/* Image - 50% on desktop */}
            <div className={`${rowCols(1)} order-1 md:order-2`}>
              {images && images[1] && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {images[1].annotations && images[1].annotations.length > 0 ? (
                    <AnnotatedImage
                      src={images[1].src}
                      alt={images[1].alt}
                      annotations={images[1].annotations}
                      className="w-full rounded-lg"
                    />
                  ) : (
                    <MaximizableImage
                      src={images[1].src}
                      alt={images[1].alt}
                      caption={images[1].caption}
                      className="w-full rounded-lg"
                      fit="contain"
                    />
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SprintZeroSection;