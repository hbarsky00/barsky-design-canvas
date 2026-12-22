import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeader from "../shared/SectionHeader";
// One work history, in src/data/workHistory.ts. This component used to keep
// its own copy, which is how the content export drifted into fiction.
import { workHistory } from "@/data/workHistory";

const RecentAdventuresSection: React.FC = () => {
  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Experience"
            title="Recent adventures"
            subtitle="A journey through innovative product design and user experience at leading tech companies"
          />
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6 md:space-y-8">
          {workHistory.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 p-6 rounded-lg border border-border/50 bg-surface/50 hover:bg-surface/80 hover:border-primary/20 transition-all duration-300">
                
                {/* Content */}
                <div className="flex-1 grid md:grid-cols-2 gap-4 md:gap-8">
                  {/* Left: Role and Company */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-on-surface group-hover:text-primary transition-colors duration-300">
                      {experience.role}
                    </h3>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-lg font-medium text-primary">
                        {experience.company}
                      </span>
                      <span className="whitespace-nowrap text-sm text-on-surface-variant">
                        {experience.duration}
                      </span>
                    </div>
                  </div>
                  
                  {/* Right: Description */}
                  <div>
                    <p className="text-on-surface-variant leading-relaxed group-hover:text-on-surface transition-colors duration-300">
                      {experience.blurb}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 md:mt-16 text-center"
        >
          <p className="text-on-surface-variant mb-4">
            Want to learn more about my experience?
          </p>
          <a
            href="#bio"
            /* Was 160x24 at 375 and 768 — a standalone CTA under the 44px
               touch floor this site holds everywhere else. The padding grows
               the target without moving the text off its own baseline. */
            className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 -mx-3 rounded-sm
                       text-primary hover:text-primary-glow transition-colors duration-300 font-medium"
          >
            Read my full story
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default RecentAdventuresSection;