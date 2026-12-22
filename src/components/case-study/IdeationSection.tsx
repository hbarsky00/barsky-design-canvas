import React from "react";
import MaximizableImage from "@/components/project/MaximizableImage";
import { IdeationSection as IdeationSectionType } from "@/data/structuredCaseStudies";
import { Badge } from "@/components/ui/badge";

interface IdeationSectionProps {
  ideationData: IdeationSectionType;
}

const IdeationSection: React.FC<IdeationSectionProps> = ({ ideationData }) => {
  return (
    <section 
      /* id removed 2026-11-17: StructuredCaseStudyLayout already wraps this in
         <section id="ideation">, so both elements carried the same id.
         Duplicate ids are invalid HTML; the outer section is the anchor. */
      data-section="ideation"
      className="section-spacing scroll-mt-[calc(var(--header-height,64px)+1rem)]"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center">
          {/* The same pill as the other section labels on this page. A Badge set
              it larger, outlined and in a second style. */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-eyebrow header-spacing">
            IDEATION
          </div>
          <h2 className="text-section-title font-display content-rail-center">
            Multiple iterations
          </h2>
          <p className="text-base text-neutral-600 content-spacing max-w-[65ch] mx-auto">
            {ideationData.subhead}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ideationData.bubbles.map((bubble, index) => (
            <div
              key={index}
              /* `tabIndex={0}` removed 2026-12-03, for the reason given in
                 KeyInsightsRow — with one difference that made it worse here:
                 that card at least carried role="article" and a name, so a
                 screen-reader user landing on it was told what it was. This
                 one had neither, so Tab put focus on a bare group of text and
                 announced the raw contents with no context and nothing to
                 activate. The dead `focus-within:` ring went with it; a Badge
                 renders a <div>, so nothing in this card can take focus. */
              className="group bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm h-full transition-all duration-200 hover:translate-y-[-2px] hover:shadow-md hover:border-neutral-300"
            >
              <div className="flex items-start justify-between mb-4">
                <Badge variant="outlined" className="text-xs font-medium">
                  {index + 1}
                </Badge>
              </div>
              <h3 className="text-subsection-title font-display mb-3 text-left">
                {bubble.title}
              </h3>
              <p className="text-base text-neutral-700 leading-relaxed text-left">
                {bubble.description}
              </p>
            </div>
          ))}
        </div>

        {/* Wireframe Image - appears after bubbles, before iterations */}
        {ideationData.wireframeImage && (
          <div className="mt-12">
            {/* Was a bare <img> under a figure that advertised cursor-pointer and
                did nothing when clicked. Every other section reaches this image
                through MaximizableImage, so a dense board can be opened full
                screen; this one could not, which is the difference between a
                readable wireframe sheet and a wall of 40px type. */}
            <MaximizableImage
              src={ideationData.wireframeImage.src}
              alt={ideationData.wireframeImage.alt}
              caption={ideationData.wireframeImage.caption}
              fit="contain"
              className="rounded-xl shadow-lg"
            />
          </div>
        )}

      </div>
    </section>
  );
};

export default IdeationSection;