import React from "react";
import { IdeationIteration } from "@/data/structuredCaseStudies";
import MaximizableImage from "../project/MaximizableImage";

interface IterationsSectionProps {
  iterations?: IdeationIteration[];
}

const IterationsSection: React.FC<IterationsSectionProps> = ({ iterations }) => {
  // Return null if no iterations provided
  if (!iterations || iterations.length === 0) {
    return null;
  }
  return (
    <section 
      className="section-snap scroll-mt-[calc(var(--header-height,64px)+1rem)] py-4"
      aria-labelledby="iterations-heading"
    >
      <span id="iterations-heading" className="sr-only">Design iterations</span>
      
      <div className="w-full px-4 md:px-8">
        {/* The grid is built for a pair of iterations. With one, it parked the
            image in the left column while every other board on the page centred
            on the rail — on /project/email-creation-ai that put the
            low-fidelity board 292px left of the rest. */}
        <div className={iterations.length === 1 ? "flex justify-center" : "case-study-image-grid"}>
          {iterations.slice(0, 4).map((iteration, index) => (
            <div 
              key={index}
              id={`iteration-${index + 1}`}
              data-section={`iteration-${index + 1}`}
              className="case-study-image-container"
            >
              <div className="text-xs tracking-widest uppercase text-neutral-500 font-medium text-center mb-3 px-4">
                {iteration.label}
              </div>
              {/* `blurb` is the authored caption for this board. It was declared on
                  IdeationIteration, written on herbalink and email-creation-ai, and
                  never passed to anything — so those boards rendered with no caption
                  at all. Found 2026-12-03 by check-case-study-prose.ts. */}
              <MaximizableImage
                src={iteration.imageSrc}
                alt={iteration.alt}
                caption={iteration.blurb}
                annotations={iteration.annotations}
                imageList={iterations.map(iter => iter.imageSrc)}
                currentIndex={index}
                fit="contain"
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IterationsSection;