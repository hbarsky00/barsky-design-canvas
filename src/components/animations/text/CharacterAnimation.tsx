import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CharacterAnimatedTextProps } from "./AnimatedTextTypes";
import { characterAnimation } from "./CharacterAnimationVariants";
import { useAnimatedText } from "./useAnimatedText";
export const CharacterAnimation: React.FC<CharacterAnimatedTextProps> = ({
  text,
  tag = "div",
  className,
  delay = 0,
  staggerChildren = 0.03,
  duration = 0.5,
  animation = "fade",
  animateOnce = true,
  onComplete,
  type
}) => {
  const {
    elementRef,
    isVisible
  } = useAnimatedText({
    text,
    delay,
    staggerChildren,
    duration,
    animateOnce,
    onComplete
  });
  const Tag = tag as any;

  /* `MotionConfig reducedMotion="user"` at the app root (App.tsx) neutralises
     transforms and transition *durations*, but a `delay` is neither, so the
     per-word stagger survived it. Measured on the built homepage, 2026-12-04,
     on the 16-word subtitle — ms from scrollIntoView, first word / last word:

       prefers-reduced-motion: no-preference   1295 / 1864   spread 569ms
       prefers-reduced-motion: reduce           254 /  822   spread 568ms

     The transition is skipped (the first word arrives a second sooner) and
     the sentence still assembles word by word over the same half second. A
     reader who has asked the platform for less motion is the reader least
     served by text that arrives in pieces. Scale 0 collapses every word's
     delay to 0 and the run appears at once. `useReducedMotion` is already
     the pattern here — FloatingConsultationBubble and
     VideoCaseStudiesSection both use it. */
  const prefersReducedMotion = useReducedMotion();

  /**
   * Every variant in CharacterAnimationVariants uses `custom` purely as a
   * delay multiplier (`delay: i * 0.03`, `i * 0.09` for typewriter, and so
   * on), so scaling what we pass as `custom` compresses a run's stagger
   * without changing its order or its feel.
   *
   * Why it needs compressing. Measured cold on the homepage, 2026-12-04,
   * ms from scrollIntoView to the run's last word reaching opacity > 0.95
   * minus its first word — i.e. how long the sentence takes to assemble:
   *
   *     2 words  109ms      7 words   548ms
   *     3 words  173ms     13 words  1092ms
   *     4 words  263ms     14 words  1176ms
   *     6 words  461ms     16 words  1362ms
   *
   * It tracks word count at ~90ms a word with no ceiling. On a 3-word
   * heading that reads as a deliberate typed effect. On the three long runs
   * it is a *sentence* still arriving 1.1–1.4s after its section scrolls in,
   * and in each one the last word is the one carrying the meaning — "…is in
   * the archive.", "…leading tech companies", "Short messages are fine."
   * A reader scrolling at any normal speed reads a half-built sentence.
   *
   * 6.5 steps is the budget: at typewriter's 0.09s that is a ~0.59s spread.
   * Runs of 7 words or fewer are below it and are left exactly as they were;
   * only the long ones compress.
   */
  const STAGGER_STEP_BUDGET = 6.5;
  const staggerScale = (count: number) =>
    prefersReducedMotion ? 0 : Math.min(1, STAGGER_STEP_BUDGET / Math.max(1, count - 1));

  // Render characters or words based on type
  const renderElements = () => {
    if (type === "character") {
      const chars = text.split("");
      const charScale = staggerScale(chars.length);
      return chars.map((char, index) => <motion.span key={`char-${index}`} custom={index * charScale} variants={characterAnimation[animation]} className={animation === "typewriter" ? "inline-block" : ""} style={{
        display: "inline-block",
        whiteSpace: "pre"
      }}>
          {char}
        </motion.span>);
    } else {
      // type === "word"
      //
      // The space between words is a real space character, not a margin.
      // This used to be `className="inline-block mr-[0.25em]"` with the space
      // dropped, which meant every animated heading on the site serialised as
      // one run-on word: a screen reader announced "Fiveproductsyoucanopen
      // rightnow", and the same string is what a non-JS crawler reads out of
      // the prerendered HTML. It looked right and read as gibberish.
      //
      // Whitespace between inline-block elements still renders as a word space,
      // so this also drops the trailing margin the last word used to carry,
      // which was pushing centred headings a quarter-em off centre.
      const words = text.split(" ");
      const wordScale = staggerScale(words.length);
      return words.map((word, index) => <React.Fragment key={`word-${index}`}>
          {index > 0 ? " " : null}
          <motion.span custom={index * wordScale} variants={characterAnimation[animation]} className="inline-block">
            {word}
          </motion.span>
        </React.Fragment>);
    }
  };
  return <Tag ref={elementRef} className={cn("block", className)}>
      <motion.span initial="hidden" animate={isVisible ? "visible" : "hidden"} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerChildren
        }
      }
    }}>
        {renderElements()}
      </motion.span>
    </Tag>;
};