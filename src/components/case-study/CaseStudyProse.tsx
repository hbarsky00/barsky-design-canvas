import React from "react";

interface CaseStudyProseProps {
  text: string;
  className?: string;
}

/**
 * Case-study text whose author wrote line breaks inside it: "\n• " lines
 * become a list, and blank lines separate paragraphs.
 *
 * These strings went straight into a <p>, where a newline is just a space, so
 * HerbaLink's results read "Results: • 92% task completion • 4.8/5 trust
 * score • ..." as one running sentence. Same words, now a real list. The gate
 * in check-case-study-prose.ts ignores the bullet character for this reason.
 * Its outcome ran a customer quote straight into "Where it stands:" the same way.
 */
const CaseStudyProse: React.FC<CaseStudyProseProps> = ({ text, className = "" }) => {
  const lines = text.split("\n");
  const items = lines.filter((l) => l.startsWith("• ")).map((l) => l.slice(2));
  if (items.length === 0) {
    const paragraphs = text.split(/\n\s*\n/);
    if (paragraphs.length === 1) return <p className={className}>{text}</p>;
    return (
      <div className={`${className} space-y-4`}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    );
  }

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
