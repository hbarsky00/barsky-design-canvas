import React from "react";

interface CaseStudyProseProps {
  text: string;
  className?: string;
}

/**
 * A case-study paragraph whose author wrote "\n• " lines inside it.
 *
 * These strings went straight into a <p>, where a newline is just a space, so
 * HerbaLink's results read "Results: • 92% task completion • 4.8/5 trust
 * score • ..." as one running sentence. Same words, now a real list. The gate
 * in check-case-study-prose.ts ignores the bullet character for this reason.
 */
const CaseStudyProse: React.FC<CaseStudyProseProps> = ({ text, className = "" }) => {
  const lines = text.split("\n");
  const items = lines.filter((l) => l.startsWith("• ")).map((l) => l.slice(2));
  if (items.length === 0) return <p className={className}>{text}</p>;

  const intro = lines.filter((l) => l && !l.startsWith("• ")).join(" ");
  return (
    <div className={className}>
      {intro && <p>{intro}</p>}
      <ul className="mt-3 list-disc space-y-2 pl-5 text-left marker:text-primary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default CaseStudyProse;
