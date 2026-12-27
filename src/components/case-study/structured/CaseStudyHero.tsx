import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageSquareText } from "lucide-react";
import { useLocation } from "react-router-dom";
import { openConcierge } from "@/components/concierge/openConcierge";
import ProjectActionsCompact from "@/components/project/ProjectActionsCompact";
import { useImageMaximizer } from "@/context/ImageMaximizerContext";
import { imgDims } from "@/utils/imageDims";
import { srcSetFor } from "@/utils/responsiveImage";
import { StructuredCaseStudyData } from "@/data/structuredCaseStudies";
import {
  getCaseStudyHero,
  CaseStudyHeroConfig,
  HeroMedia,
} from "@/data/caseStudyHeroes";

interface CaseStudyHeroProps {
  caseStudyData: StructuredCaseStudyData;
  heroAsImage?: boolean;
}

/**
 * A board wider than this can't survive a half-rail column: DAE's explorer
 * board is 2168x725, which renders at 640px in a split layout and makes its
 * panes unreadable. Anything at 2.2:1 or wider drops under the copy and takes
 * the full rail instead — and on a phone it gets a swipe rail, below.
 */
const STACK_ABOVE_RATIO = 2.2;

/** Below this, the asset is a phone screen and needs a width cap on a phone. */
const PORTRAIT_BELOW_RATIO = 0.7;

/** Studies with no entry get the same structure in the house light palette. */
const deriveConfig = (d: StructuredCaseStudyData): CaseStudyHeroConfig => ({
  eyebrow: d.tags.slice(0, 3).join(" · "),
  accentPhrase: "",
  metrics: (d.heroMetrics ?? []).slice(0, 2),
  media: [],
  theme: "light",
  accentText: "text-blue-600",
  surface: "bg-gradient-to-b from-slate-50 via-white to-white",
  glow:
    "radial-gradient(60% 55% at 72% 24%, rgba(37, 99, 235, 0.12), transparent 70%)",
});

interface HeroImageProps {
  media: HeroMedia;
  /** Rendered below lg in place of `media`, when the project has one. */
  mobileMedia?: HeroMedia;
  theme: "light" | "dark";
  priority: boolean;
  /** Wide boards get a swipe rail on a phone instead of an unreadable strip. */
  wideScroll?: boolean;
  /** `from-` colour for the edge fade on that rail. */
  scrollFade?: string;
  className?: string;
}

const HeroImage: React.FC<HeroImageProps> = ({
  media,
  mobileMedia,
  theme,
  priority,
  wideScroll = false,
  scrollFade = "from-background",
  className = "",
}) => {
  const large = imgDims(media.src);
  const small = mobileMedia ?? media;
  const smallDims = imgDims(small.src);

  /* Every figure BELOW the hero on a case study opens the lightbox: `role
     ="button"`, `tabIndex={0}`, `aria-label="View ... full size"`. The hero
     was the one image on the page that did not, measured 2026-12-08 across
     all five studies -- and it is the first and largest piece of evidence
     there, painted at 335px on a 375px phone from a board several times that
     wide. Tapping it did nothing while tapping the research board below it
     opened full screen.

     Same context, same component, so the modal, its focus handling, its
     Escape and its prev/next are identical to the figures'.

     NOT on a `wideScroll` board: that one already answers "show me this
     bigger" with a swipe rail, and a tap target over a horizontal scroller
     turns every swipe into a possible click. */
  const { maximizeImage } = useImageMaximizer();
  /* Mirrors the <source media> below exactly: at 768 and up the <source>
     paints `media`, under it the <img> paints `small`. Opening the other one
     would hand the viewer an image they are not looking at. */
  const openFullSize = React.useCallback(() => {
    const desktop =
      typeof window !== "undefined" &&
      !!mobileMedia &&
      window.matchMedia("(min-width: 768px)").matches;
    const shown = desktop ? media : small;
    maximizeImage(shown.src, shown.alt);
  }, [maximizeImage, media, small, mobileMedia]);
  const portrait =
    !!smallDims.width &&
    !!smallDims.height &&
    smallDims.width / smallDims.height < PORTRAIT_BELOW_RATIO;

  /* A cut-out gets a drop shadow; a screenshot board gets a panel edge, or it
     floats on the wash with no boundary. Either way nothing is cropped — no
     overflow-hidden, no fixed aspect box — so the image sets its own height and
     keeps every edge. */
  const chrome = media.bare
    ? "drop-shadow-[0_28px_60px_rgba(2,6,23,0.55)]"
    : theme === "dark"
    ? "rounded-xl sm:rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-black/60"
    : "rounded-xl sm:rounded-2xl ring-1 ring-slate-900/10 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)]";

  /* A 780x1688 phone screen at the full column width is 758px tall on a 390px
     phone — the hero would be nothing but one screenshot. Capped on small
     screens only; the desktop asset it swaps to is always wider than its
     column, so there is nothing to cap up there. */
  /* Each branch owns its own height. The base class used to hardcode `h-auto`
     in front of this, and Tailwind emits `.h-auto` after `.h-60`, so `h-auto`
     won and the wideScroll height cap never applied — a dead utility noted on
     2026-11-20 and the reason ManuscriptRx's hero measured 0x0 on a phone.
     With height:auto AND width:auto AND max-w-none, inside the min-w-0 column
     that the 2026-11-20 fix correctly introduced, there was nothing left to
     give the image a size: the column no longer took its min-content width
     from the board, so width resolved to 0 and the aspect ratio took the
     height to 0 with it. A definite height restores it — width then follows
     the 3:1 aspect to ~720px and scrolls inside the wrapper below. */
  const sizing = wideScroll
    ? "h-60 w-auto max-w-none sm:h-72 md:h-auto md:w-full"
    : portrait
    ? "h-auto mx-auto w-full max-w-[13.5rem] sm:max-w-[16rem] md:max-w-none"
    : "h-auto w-full";

  /* Measured on the built dist at 375 / 768 / 1024 / 1440 across every live
     case study, not guessed. The main board runs the full rail until lg and
     then shares a split rail with the copy, so its box SHRINKS at 1024
     (705 -> 493) before growing back to 634 at 1440 — a curve no single vw
     value describes. A board at 2.2:1 or wider stacks under the copy instead
     and keeps the whole rail (705 / 945 / 1216), and on a phone it sits in a
     swipe rail at a fixed 240px height, which makes it 720px WIDE on a 375px
     screen: the one case where the obvious `100vw` would have understated the
     box by half. A portrait phone screen is capped at 13.5rem on a phone and
     is an inset elsewhere, so it never needs more than ~230px.

     Every stop is set just above the widest box measured in its range. A
     `sizes` that understates the box picks a candidate too small and ships a
     blurry image, which is worse than shipping the original. */
  /* The main board's curve, from 768 up. Used by the <source>, and by the
     <img> too when there is no phone asset to swap in. */
  const boardSizes = wideScroll
    ? "95vw"
    : "(max-width: 1023px) 92vw, (max-width: 1279px) 50vw, 46vw";

  /* The <source> only ever applies at 768 and up, where `media` is the main
     board — whatever shape the phone asset happened to be.

     Getting this wrong is not theoretical: the first version of this code
     derived ONE `sizes` from `portrait`, which is measured on the PHONE
     asset, and handed it to the <source> as well. On /project/catchbuddy the
     phone asset is a portrait screenshot, so the desktop board went out with
     `sizes="170px"` against a 634px box — a 3.7x understatement, which the
     browser answers by fetching the smallest candidate. The hero of a case
     study, visibly soft, on every desktop. Caught by measuring at 1440, not
     by reading the diff. */
  const sourceSizes = boardSizes;

  /* The <img> is the phone asset when there is one, and then it only ever
     paints below 768. With no phone asset it is the whole image at every
     width and needs the full curve. */
  const imgSizes = mobileMedia
    ? portrait
      ? "230px"
      : "92vw"
    : portrait
    ? "(max-width: 767px) 230px, 170px"
    : wideScroll
    ? /* The swipe rail gives a 3:1 board a fixed 240px height on a phone,
         which makes it 720px WIDE inside a 375px viewport. `95vw` would be
         356 — the one place the obvious answer understates by half. */
      "(max-width: 767px) 740px, 95vw"
    : boardSizes;

  const img = (
    <picture>
      {/* One request per viewport: the phone never downloads the desktop board
          and vice versa. */}
      {mobileMedia && (
        <source
          media="(min-width: 768px)"
          srcSet={srcSetFor(media.src) ?? media.src}
          sizes={sourceSizes}
          width={large.width || undefined}
          height={large.height || undefined}
        />
      )}
      <img
        src={small.src}
        srcSet={srcSetFor(small.src)}
        sizes={imgSizes}
        alt={small.alt}
        width={smallDims.width || undefined}
        height={smallDims.height || undefined}
        /* Both HeroImage call sites are inside the hero, so neither is ever
           below the fold and neither should be deferred. `priority` picks which
           of the two outranks the other as the LCP candidate; it does not
           decide whether the image loads at all. The inset was `loading="lazy"`
           while sitting 352px down /project/business-management — the only
           above-the-fold lazy image left on the site (measured 2026-11-30). */
        loading="eager"
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        /* No `cursor-zoom-in` here: `[role="button"] { cursor: pointer }` is
           emitted three times in index.css after the Tailwind utilities and
           wins at equal specificity, so the class measured as dead (computed
           `pointer`) on the built page. Pointer is also what every figure
           below the hero already shows, so the two match. */
        className={`block ${sizing} ${chrome} ${className}`}
        {...(wideScroll
          ? {}
          : {
              role: "button" as const,
              tabIndex: 0,
              "aria-label": `View ${small.alt} full size`,
              onClick: openFullSize,
              onKeyDown: (e: React.KeyboardEvent<HTMLImageElement>) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFullSize();
                }
              },
            })}
        /* Cap at the source's own pixel width so nothing is ever blown up past
           native. Skipped when a class already owns max-width. */
        style={
          !portrait && !wideScroll && large.width
            ? { maxWidth: large.width }
            : undefined
        }
      />
    </picture>
  );

  if (!wideScroll) return img;

  /* Horizontal scroll is the honest answer for a 3:1 board on a 390px screen:
     ManuscriptRx and DAE have no portrait product art, and shrinking the board
     to fit makes its screens unreadable. Swiping across it keeps them legible.
     The negative margin lets it start and end at the page edge.

     Two things were missing from it, found 2026-12-01 (evening) measuring
     /project/email-creation-ai at 375px, where this board renders 720px wide
     inside a 375px window — 345px of it off-screen:

     1. It was not reachable by keyboard. A scroll container is only
        keyboard-scrollable if it can take focus, so arrow keys did nothing and
        half the hero was unreachable without a pointer (WCAG 2.1.1).
        `tabIndex={0}` plus `role="group"` and a name makes it a real stop and
        tells a screen-reader user what they have landed on.
     2. Nothing said it scrolled. On a touch device the scrollbar is hidden
        until the gesture starts, so the board read as a clipped image — a
        rendering fault rather than an invitation. The right-edge fade is the
        cue, and it is `hidden` from `md` up where the container stops
        scrolling at all, so it can never veil a board that fits.

     The fade is `pointer-events-none` so it cannot eat the swipe, and it is
     painted with the hero's own surface colour. It sits at the page edge, where
     the scroller ends: inset by the hero padding and painted white, it was a
     pale bar down the middle of ManuscriptRx's dark board. */
  return (
    <div className="relative md:static">
      <div
        tabIndex={0}
        role="group"
        aria-label={`${small.alt || "Product screens"} — scroll sideways to see the full board`}
        className="-mx-5 overflow-x-auto overscroll-x-contain px-5 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:overflow-visible md:px-0 md:pb-0
                   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {img}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l to-transparent sm:-right-6 md:hidden ${scrollFade}`}
      />
    </div>
  );
};

const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({
  caseStudyData,
  heroAsImage = false,
}) => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const config = getCaseStudyHero(caseStudyData.id) ?? deriveConfig(caseStudyData);
  const dark = config.theme === "dark";

  /* heroVideo is a still in practice: VideoPlayer only embeds YouTube and Loom,
     and every heroVideo on this site is a local .mp4, so it has always rendered
     its poster inside a white 16:9 letterbox and nothing more. Treating the
     poster as what it is — the fallback image — also stops a cut-out sitting in
     a white box on a dark hero. */
  const posterMedia: HeroMedia | undefined = (() => {
    const poster = heroAsImage ? undefined : caseStudyData.heroVideo?.poster;
    const src = poster || caseStudyData.seoData?.image;
    if (!src) return undefined;
    return {
      src,
      alt:
        (poster && caseStudyData.heroVideo?.alt) ||
        `${caseStudyData.title} product interface`,
      role: "primary",
    };
  })();

  const primary = config.media.find((m) => m.role === "primary") ?? posterMedia;
  const inset = config.media.find((m) => m.role === "inset");
  const mobileMedia = config.media.find((m) => m.role === "mobile") ?? inset;

  /* Sizing the inset by width works for a near-square card and fails for a
     780x1688 phone: at 1024px that was 128x277 against a 493x308 primary, i.e.
     the phone covered nine tenths of the screen behind it. A tall inset is
     sized by height instead, so it stays the same proportion of the primary at
     every width. */
  const insetDims = inset ? imgDims(inset.src) : null;
  const insetIsTall =
    !!insetDims?.width && !!insetDims?.height && insetDims.height > insetDims.width * 1.2;

  const primaryDims = primary ? imgDims(primary.src) : { width: 0, height: 0 };
  const ratio =
    !primaryDims.width || !primaryDims.height
      ? 16 / 9
      : primaryDims.width / primaryDims.height;
  const stacked = ratio >= STACK_ABOVE_RATIO;

  const titleParts = (() => {
    const at = config.accentPhrase ? caseStudyData.title.indexOf(config.accentPhrase) : -1;
    if (at === -1) return null;
    return [
      caseStudyData.title.slice(0, at),
      config.accentPhrase,
      caseStudyData.title.slice(at + config.accentPhrase.length),
    ];
  })();

  /* A 3.4rem headline is right for "CatchBuddy: Trust Is the Product, Not a
     Settings Page" and five lines deep for HerbaLink's, which is half as long
     again. The copy column is fixed, so the type scale moves instead. */
  const longTitle = caseStudyData.title.length > 48;

  const rise = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };

  const media = primary ? (
    <div className="relative">
      <HeroImage
        media={primary}
        mobileMedia={mobileMedia}
        theme={config.theme}
        priority
        scrollFade={config.scrollFade}
        wideScroll={(stacked || !!primary.scrollOnMobile) && !mobileMedia}
      />

      {/* The inset only appears from md, where the desktop artwork is also in
          play. Below that it IS the main image, so layering it on itself would
          be nonsense. */}
      {inset && (
        <HeroImage
          media={inset}
          theme={config.theme}
          priority={false}
          className={`absolute -bottom-8 -left-6 hidden !max-w-none md:block ${
            insetIsTall ? "!h-[74%] !w-auto" : "!w-[30%]"
          }`}
        />
      )}
    </div>
  ) : null;

  return (
    <section
      id="hero"
      data-section="hero"
      className={`relative isolate flex w-full items-center scroll-mt-[calc(var(--header-height,64px)+1rem)] lg:min-h-[32rem] xl:min-h-[36rem] ${config.surface}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: config.glow }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div
          className={
            stacked || !primary
              ? "flex flex-col gap-8 sm:gap-10 lg:gap-14"
              : "grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12 xl:gap-16"
          }
        >
          <motion.div
            {...rise}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={stacked ? "max-w-3xl" : ""}
          >
            <p
              className={`text-[0.68rem] font-semibold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.18em] ${
                dark ? "text-white/60" : "text-slate-600"
              }`}
            >
              {config.eyebrow}
            </p>

            <h1
              className={`mt-4 font-display font-semibold leading-[1.1] tracking-tight sm:mt-5 ${
                longTitle
                  ? "text-[1.8rem] sm:text-[2.2rem] lg:text-[2.6rem] xl:text-[2.9rem]"
                  : "text-[1.95rem] sm:text-4xl lg:text-5xl xl:text-[3.4rem]"
              } ${dark ? "text-white" : "text-slate-900"}`}
            >
              {titleParts ? (
                <>
                  {titleParts[0]}
                  <span className={config.accentText}>{titleParts[1]}</span>
                  {titleParts[2]}
                </>
              ) : (
                caseStudyData.title
              )}
            </h1>

            <p
              className={`mt-4 max-w-xl text-base leading-relaxed sm:mt-5 sm:text-lg ${
                dark ? "text-white/70" : "text-slate-600"
              }`}
            >
              {caseStudyData.description}
            </p>

            {/* No metrics in the record means no metrics row. Nothing here
                invents a number to fill the space. */}
            {config.metrics.length > 0 && (
              <dl
                /* A two-column grid on phones, not flex-wrap: DAE's
                   "Information retrieval time" is wider than half of a 350px
                   column, so wrapping dropped the second metric onto its own
                   row and cost the hero ~90px for nothing. */
                className={`mt-7 grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-6 sm:mt-9 sm:flex sm:flex-wrap sm:gap-x-10 sm:pt-7 ${
                  dark ? "border-white/15" : "border-slate-900/10"
                }`}
              >
                {config.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col sm:min-w-[8.5rem]">
                    <dt
                      className={`order-2 mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] ${
                        dark ? "text-white/60" : "text-slate-600"
                      }`}
                    >
                      {metric.label}
                    </dt>
                    <dd
                      className={`order-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${config.accentText}`}
                    >
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {caseStudyData.projectLink && (
              <div className="mt-7 max-w-md sm:mt-9">
                <ProjectActionsCompact
                  liveUrl={caseStudyData.projectLink}
                  projectTitle={caseStudyData.title}
                  projectDescription={caseStudyData.description}
                  projectPageUrl={`https://barskydesign.pro${location.pathname}`}
                />
              </div>
            )}

            {/* The contact form is 7,900-12,200px down these pages, and the three
                studies with no live product had no link in the hero at all.
                Measured 2026-12-22 at 375, 768 and 1440. Same label as the
                service pages. */}
            <p
              className={`mt-5 flex flex-wrap items-center gap-x-2 text-base ${
                dark ? "text-white/70" : "text-slate-600"
              }`}
            >
              Have a project like this?
              <a
                /* Pathname included: index.html sets <base href="/">, so a bare
                   "#contact-section" leaves for the homepage. */
                href={`${location.pathname}#contact-section`}
                onClick={openConcierge}
                aria-haspopup="dialog"
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-sm font-medium underline underline-offset-4 ${
                  dark ? "text-white" : "text-primary"
                }`}
              >
                Start a conversation
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </motion.div>

          {media && (
            <motion.div
              {...rise}
              transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
              /* min-w-0 is load-bearing below lg. A grid item defaults to
                 min-width:auto, so a wideScroll board (w-auto max-w-none) made
                 the single mobile column as wide as the image itself — 1536px
                 on HerbaLink — and the copy column went with it: headline, pitch
                 and both CTAs pushed off-screen, unreachable because html is
                 overflow-x:hidden. The lg track already says minmax(0,...),
                 which is why only phones and tablets were hit. */
              className="relative min-w-0"
            >
              {media}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
