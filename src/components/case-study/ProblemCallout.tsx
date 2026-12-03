import React from "react";
import { motion } from "framer-motion";

interface ProblemCalloutProps {
  eyebrow: string;
  statement: string;
}

const ProblemCallout: React.FC<ProblemCalloutProps> = ({ eyebrow, statement }) => {
  return (
    /* Was a <section aria-labelledby="problem-label"> — and 2026-11-17 already
       found that StructuredCaseStudyLayout wraps this in
       <section id="problem" aria-labelledby="problem-heading">, where that
       heading is an sr-only span reading "Problem". So the page shipped a
       region named "Problem" nested directly inside a region named "Problem":
       a screen-reader user listing regions on a case study heard the same name
       twice and could not tell which was which.
       This is one section's content, not a region of its own. A <div> carries
       the background band just as well. */
    <div className="w-full bg-[hsl(190_60%_96%)] section-spacing">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <div className="text-eyebrow text-primary font-display header-spacing">
            {eyebrow}
          </div>
          
          <h2 className="text-foreground font-display content-rail-center text-xl sm:text-2xl md:text-3xl lg:text-3xl leading-snug font-medium">
            {statement}
          </h2>
        </motion.div>
      </div>
    </div>
  );
};

export default ProblemCallout;