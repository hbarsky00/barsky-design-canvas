import React from "react";
import { motion } from "framer-motion";
import MaximizableImage from "@/components/project/MaximizableImage";
import ProjectVideo from "@/components/project/ProjectVideo";

interface KeyInsight {
  number: number;
  title: string;
  description: string;
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
  video?: {
    src: string;
    title: string;
    caption?: string;
  };
}

interface KeyInsightsRowProps {
  insights: KeyInsight[];
  video?: {
    src: string;
    title: string;
    caption?: string;
  };
}

const KeyInsightsRow: React.FC<KeyInsightsRowProps> = ({ insights, video }) => {
  return (
    /* Was a <section aria-labelledby="key-insights-label">. 2026-11-17 removed
       the duplicate id here; the duplicate *region name* survived it.
       StructuredCaseStudyLayout wraps this in
       <section id="key-insights" aria-labelledby="key-insights-heading">, whose
       heading is an sr-only span reading "Key insights" — the same words as the
       visible <h2> below. So a case study shipped a region named "Key insights"
       inside a region named "Key insights". The outer one is the anchor target
       and the region; this is its content, so it is a <div>. */
    <div className="w-full bg-background py-16 md:py-20">
      {/* Alias anchors for backward compatibility */}
      <div id="key-gaps" aria-hidden="true" className="absolute"></div>
      <div id="key-features" aria-hidden="true" className="absolute"></div>
      <div id="solution-features" aria-hidden="true" className="absolute"></div>
      <div id="solution" aria-hidden="true" className="absolute"></div>
      <div id="key-takeaways" aria-hidden="true" className="absolute"></div>
      <div id="solution-key-features" aria-hidden="true" className="absolute"></div>
      
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-section-title text-foreground font-display content-rail-center">
            Key insights
          </h2>
        </motion.div>

        {/* Video section - display video if provided */}
        {video && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="mb-12 md:mb-16"
          >
            <ProjectVideo
              src={video.src}
              title={video.title}
              caption={video.caption}
              className="w-full rounded-lg shadow-sm"
            />
          </motion.div>
        )}

        {/* Images section - display any images from the first insight that has them */}
        {insights.find(insight => insight.images?.length)?.images && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="mb-12 md:mb-16"
          >
            <div className="grid grid-cols-1 gap-6">
              {insights.find(insight => insight.images?.length)?.images?.map((image, index) => (
                <div key={index}>
                  <MaximizableImage
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto rounded-lg shadow-sm"
                  />
                  {image.caption && (
                    <p className="text-sm text-muted-foreground mt-3 text-center content-rail-center">
                      {image.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              /* `tabIndex={0}` removed 2026-12-03. Walking Tab down
                 /project/herbalink put focus on these three cards (stops
                 16-18) and on Multiple iterations' four (21-22 and past the
                 probe's end) — seven stops a study on text that does nothing
                 when activated. Two of them were still at opacity 0, before
                 the scroll reveal. A card of prose is content, not a control:
                 a screen reader reads it in document order either way, and
                 role="article" with a name still lets one jump between them.
                 The `focus-within:` ring went with it — nothing inside these
                 cards can take focus, so it could never match. */
              className="group h-full bg-white border border-border rounded-[20px] p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-200"
              role="article"
              aria-labelledby={`insight-${insight.number}-title`}
            >
              <div className="h-full flex flex-col">
                {/* Number pill */}
                <div className="flex items-start mb-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 bg-muted text-muted-foreground text-sm font-medium rounded-full shrink-0">
                    {insight.number}
                  </span>
                </div>
                
                {/* Content */}
                <div className="flex flex-col flex-1 justify-center">
                  <h3 
                    id={`insight-${insight.number}-title`}
                    className="text-base md:text-lg font-medium text-foreground font-display mb-3 leading-tight tracking-[var(--letter-spacing-normal)]"
                  >
                    {insight.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyInsightsRow;