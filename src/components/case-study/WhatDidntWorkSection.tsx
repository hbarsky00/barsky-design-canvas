
import React from "react";
import { motion } from "framer-motion";
import MaximizableImage from "@/components/project/MaximizableImage";
import AnnotatedImage from "./AnnotatedImage";
import CaseStudyProse from "./CaseStudyProse";
import { ImageAnnotation } from "@/data/structuredCaseStudies";

interface WhatDidntWorkMetric {
  value: string;
  label: string;
  description?: string;
}

interface WhatDidntWorkImage {
  src: string;
  alt: string;
  caption?: string;
  annotations?: ImageAnnotation[];
}

interface WhatDidntWorkData {
  title: string;
  content: string; // Changed from 'description' to 'content' to match data structure
  eyebrow?: string;
  metrics?: WhatDidntWorkMetric[];
  images?: WhatDidntWorkImage[];
}

interface WhatDidntWorkSectionProps {
  whatDidntWorkData: WhatDidntWorkData;
}

const WhatDidntWorkSection: React.FC<WhatDidntWorkSectionProps> = ({ 
  whatDidntWorkData 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-12 text-center"
    >
      {/* Header */}
      <div className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-eyebrow text-orange-700 mb-4">
        {whatDidntWorkData.eyebrow || "WHAT DIDN'T WORK"}
      </div>
      {/* Only when there is a title. DAE Search carries title: "" in
          structuredCaseStudies.ts — the one study of eight that does — and this
          rendered as a literally empty <h2> in the shipped HTML, which is
          invalid and puts a hole in the heading outline. Nothing is lost by
          dropping it: the section is already labelled by the sr-only
          <h2 id="what-didnt-work-heading"> that the layout renders above this.

          Not filled in with invented copy. If DAE should carry a headline here
          like the other seven do, that is Hiram's line to write. */}
      {whatDidntWorkData.title && (
        <h2 className="text-section-title text-foreground font-display content-rail-center mb-4">
          {whatDidntWorkData.title}
        </h2>
      )}
      
      {/* Description */}
      <div className="content-rail-left mb-8">
        <CaseStudyProse
          text={whatDidntWorkData.content}
          className="text-lg text-muted-foreground leading-relaxed max-w-measure mx-auto"
        />
      </div>

      {/* Metrics */}
      {whatDidntWorkData.metrics && whatDidntWorkData.metrics.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {whatDidntWorkData.metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 bg-card rounded-lg shadow-sm border border-border/20"
            >
              <div className="text-impact-metric-neutral-lg text-orange-600 mb-2">
                {metric.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {metric.label}
              </div>
              {metric.description && (
                <div className="text-xs text-muted-foreground mt-1">
                  {metric.description}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Images */}
      {whatDidntWorkData.images && whatDidntWorkData.images.length > 0 && (
        <div className="grid gap-6 md:gap-8">
          {whatDidntWorkData.images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              {image.annotations && image.annotations.length > 0 ? (
                <AnnotatedImage
                  src={image.src}
                  alt={image.alt}
                  annotations={image.annotations}
                  className="w-full rounded-lg shadow-sm"
                />
              ) : (
                <MaximizableImage
                  src={image.src}
                  alt={image.alt}
                  caption={image.caption}
                  fit="contain"
                  className="w-full rounded-lg shadow-sm"
                />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default WhatDidntWorkSection;
