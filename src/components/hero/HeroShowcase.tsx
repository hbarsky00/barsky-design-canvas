import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { HERO_SCENES, type HeroScene, type HeroShot } from "@/data/heroScenes";
import { imgDims } from "@/utils/imageDims";
import { srcSetFor } from "@/utils/responsiveImage";
import { trackEvent } from "@/lib/analytics";

/**
 * The homepage hero's product stage: four scenes, one at a time.
 *
 * Scene one is in the served HTML and stays in normal flow, so it sets the
 * height of the stage for all of them and nothing below ever moves. The others
 * are laid over the same box and are not in the page until they are about to be
 * needed.
 *
 * There is no timer. The line above the current label is a CSS animation, and
 * the next scene is asked for when it ends, so pausing the line is pausing the
 * rotation and the two cannot disagree.
 *
 * The rotation stops for good when the visitor picks a scene or presses Pause,
 * and waits while a caption is hovered, the stage has keyboard focus, or it is
 * off screen or in a background tab. Hovering the screens does not hold it: with
 * the mouse resting there it looked stuck. With reduced motion it never starts.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";
const useReducedMotion = () =>
  useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );

const RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

const FRAME = "rounded-lg ring-1 ring-white/10 shadow-2xl shadow-black/60 lg:rounded-xl";

/** The caption on a screen, and the link to its case study. Covers the whole screen. */
const ShotLink: React.FC<{ shot: HeroShot; scene: string; className: string }> = ({
  shot,
  scene,
  className,
}) => (
  <Link
    to={shot.to}
    onClick={() => trackEvent("hero_case_study_click", "hero", `${scene}:${shot.to}`)}
    className={`group/shot absolute inset-0 rounded-lg lg:rounded-xl ${RING}`}
  >
    <span
      data-hold=""
      className={`absolute inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10
                  bg-slate-900/85 px-3 py-2 shadow-lg shadow-black/40 backdrop-blur-sm transition-colors
                  group-hover/shot:border-white/40 ${className}`}
    >
      <span className="flex flex-col">
        <span className="text-sm font-semibold leading-tight text-white">{shot.name}</span>
        <span className="text-xs leading-tight text-white/60">{shot.kind}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
      <span className="sr-only">case study</span>
    </span>
  </Link>
);

const Shot: React.FC<
  { shot: HeroShot } & Pick<
    React.ImgHTMLAttributes<HTMLImageElement>,
    "sizes" | "className" | "style" | "fetchPriority" | "loading"
  >
> = ({ shot, ...img }) => (
  <img
    {...imgDims(shot.src)}
    src={shot.src}
    srcSet={srcSetFor(shot.src)}
    alt={shot.alt}
    decoding="async"
    {...img}
  />
);

const WIDE = "(max-width: 639px) 142vw, (max-width: 1023px) 592px, 54vw";

/**
 * Keeps the later scenes from painting a bigger image than the phone in scene
 * one on a tablet. The largest image painted before the visitor does anything is
 * the page's LCP, so a wider one arriving with its scene moved that from 3.0s to
 * 9.7s at 768px (measured 2026-12-31).
 */
const CAP = "sm:mx-auto sm:max-w-[37rem] lg:max-w-none";

/** How each scene is arranged. Only the first may set the stage's height. */
const LAYOUTS: Record<string, React.FC<{ scene: HeroScene }>> = {
  "live-products": ({ scene }) => {
    const [phone, web] = scene.shots;
    return (
      <div className="relative w-full">
        {web && (
          <figure className="absolute right-0 top-[10%] w-[64%] sm:w-[62%] lg:w-[70%]">
            <Shot
              shot={web}
              fetchPriority="high"
              sizes="(max-width: 767px) 62vw, (max-width: 1023px) 58vw, 40vw"
              className={`w-full ${FRAME}`}
            />
            <ShotLink
              shot={web}
              scene={scene.id}
              className="-top-3 right-0 origin-top-right scale-90 sm:scale-100 lg:-top-4"
            />
            {/* Was "3x more bookings" until 2026-11-19. herbalink.live is still
                recruiting its first practitioners, so there are no bookings to
                multiply. States what is true and checkable instead. */}
            <span
              className="pointer-events-none absolute -bottom-3 right-1 inline-flex items-baseline gap-1.5 rounded-xl
                         border border-emerald-400/25 bg-emerald-950/85 px-2.5 py-1.5 sm:px-3 sm:py-2
                         backdrop-blur-sm shadow-lg shadow-black/40"
            >
              <span className="text-sm font-bold text-emerald-300">Live</span>
              <span className="text-xs text-white/70">credential-gated booking</span>
            </span>
          </figure>
        )}
        {/* High priority as well as the web screen: below 1024px the phone is
            the larger of the two and is the page's LCP element. */}
        <figure className="relative z-10 w-[46%] sm:w-[34%] sm:max-w-60 lg:w-[33%] lg:max-w-none">
          <Shot
            shot={phone}
            fetchPriority="high"
            sizes="(max-width: 639px) 46vw, (max-width: 1023px) 240px, 20vw"
            className="w-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
          />
          <ShotLink
            shot={phone}
            scene={scene.id}
            className="-top-3 left-0 origin-top-left scale-90 sm:scale-100 lg:-top-4"
          />
        </figure>
      </div>
    );
  },

  // On a phone the whole dashboard would be 350px wide and unreadable, so it is
  // cropped to the search itself.
  "enterprise-search": ({ scene }) => (
    <figure className={`relative h-[80%] w-full sm:h-auto ${CAP}`}>
      <Shot
        shot={scene.shots[0]}
        sizes={WIDE}
        className={`h-full w-full object-cover object-[12%_0] sm:h-auto ${FRAME}`}
      />
      <ShotLink
        shot={scene.shots[0]}
        scene={scene.id}
        className="-top-3 right-0 origin-top-right scale-90 sm:scale-100 lg:-top-4"
      />
    </figure>
  ),

  operations: ({ scene }) => {
    const [overview, orders] = scene.shots;
    return (
      <div className={`relative h-[80%] w-full sm:h-full ${CAP}`}>
        <figure className="relative h-full w-full sm:absolute sm:left-0 sm:top-[4%] sm:h-auto sm:w-[84%]">
          <Shot
            shot={overview}
            sizes="(max-width: 639px) 132vw, (max-width: 1023px) 498px, 46vw"
            className={`h-full w-full object-cover object-[34%_0] sm:h-auto ${FRAME}`}
          />
          <ShotLink
            shot={overview}
            scene={scene.id}
            className="-top-3 right-0 origin-top-right scale-90 sm:scale-100 lg:-top-4"
          />
        </figure>
        {orders && (
          <div className="hero-scene-front pointer-events-none absolute bottom-[2%] right-0 hidden w-[62%] sm:block">
            <Shot
              shot={orders}
              loading="lazy"
              sizes="(max-width: 1023px) 368px, 34vw"
              className={`w-full ${FRAME}`}
            />
          </div>
        )}
      </div>
    );
  },

  "regulated-ai": ({ scene }) => (
    <figure className={`relative h-[80%] w-full sm:h-auto ${CAP}`}>
      <Shot
        shot={scene.shots[0]}
        sizes={WIDE}
        className="h-full w-full object-cover sm:h-auto
                   [mask-composite:intersect]
                   [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent),linear-gradient(transparent,#000_6%,#000_94%,transparent)]"
      />
      <ShotLink
        shot={scene.shots[0]}
        scene={scene.id}
        className="-top-3 left-1/2 origin-top -translate-x-1/2 scale-90 sm:scale-100 lg:-top-4"
      />
    </figure>
  ),
};

interface Request {
  index: number;
  manual: boolean;
}

const HeroShowcase: React.FC = () => {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const scenes = useRef<(HTMLDivElement | null)[]>([]);

  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  /** Load attempt per scene. A scene with none is not in the page. */
  const [attempts, setAttempts] = useState<Record<number, number>>({ 0: 1 });
  const [failed, setFailed] = useState<number[]>([]);
  const [request, setRequest] = useState<Request | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const [wanted, setWanted] = useState(true);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [away, setAway] = useState(false);
  /** Play was pressed, so the pointer and focus still resting on it don't count. */
  const [insisted, setInsisted] = useState(false);

  const rotating = wanted && !reduce;
  const held = away || ((hovered || focused) && !insisted);

  const load = useCallback((index: number) => {
    setAttempts((now) => (now[index] ? now : { ...now, [index]: 1 }));
  }, []);

  const nextFrom = useCallback(
    (from: number, skip: number[]) => {
      for (let step = 1; step < HERO_SCENES.length; step++) {
        const index = (from + step) % HERO_SCENES.length;
        if (!skip.includes(index)) return index;
      }
      return null;
    },
    [],
  );

  // The page's own content comes first: nothing else is fetched until it is in.
  useEffect(() => {
    const done = () => setPageLoaded(true);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  useEffect(() => {
    let onScreen = true;
    const update = () => setAway(!onScreen || document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        update();
      },
      { threshold: 0.3 },
    );
    if (root.current) observer.observe(root.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Only the next scene is fetched ahead, and only while the rotation is on.
  useEffect(() => {
    const next = nextFrom(active, failed);
    if (rotating && pageLoaded && !away && next !== null) load(next);
  }, [active, away, failed, load, nextFrom, pageLoaded, rotating]);

  // Change scene once every image it shows here is decoded. Until then, and if
  // one fails, the current scene stays.
  useEffect(() => {
    if (!request || (!request.manual && (held || !rotating))) return;
    const { index, manual } = request;
    let current = true;
    const shown = Array.from(scenes.current[index]?.querySelectorAll("img") ?? []).filter(
      (img) => img.getClientRects().length > 0,
    );
    Promise.all(shown.map((img) => img.decode())).then(
      () => {
        if (!current) return;
        setPrevious(active);
        setActive(index);
        setFailed((now) => now.filter((i) => i !== index));
        setRequest(null);
        if (manual) {
          const { name, kind } = HERO_SCENES[index].shots[0];
          setAnnouncement(`Showing ${name}, ${kind}`);
        }
      },
      () => {
        if (!current) return;
        const skip = [...failed, index];
        setFailed(skip);
        const next = manual ? null : nextFrom(active, skip);
        if (next !== null) load(next);
        setRequest(next === null ? null : { index: next, manual: false });
        if (manual) setAnnouncement(`${HERO_SCENES[index].shots[0].name} could not be loaded`);
        else if (next === null) setWanted(false);
      },
    );
    return () => {
      current = false;
    };
    // `attempts` is here because a scene asked for before it was in the page
    // has no images to wait for until the render that adds it.
  }, [active, attempts, failed, held, load, nextFrom, request, rotating]);

  // A scene that is fading out is still painted, so without this Tab could land
  // on its links and lose its place when they go. React 18 has no `inert` prop.
  useEffect(() => {
    scenes.current.forEach((el, index) => {
      if (el) el.inert = index !== active;
    });
  }, [active, attempts]);

  const seen = useRef(new Set<string>());
  useEffect(() => {
    const { id } = HERO_SCENES[active];
    if (away || seen.current.has(id)) return;
    const timer = window.setTimeout(() => {
      seen.current.add(id);
      trackEvent("hero_scene_view", "hero", id);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [active, away]);

  const select = (index: number) => {
    setWanted(false);
    trackEvent("hero_scene_select", "hero", HERO_SCENES[index].id);
    if (index === active) return setRequest(null);
    // A scene that failed gets new <img> elements, which is what retries it.
    setAttempts((now) =>
      failed.includes(index) || !now[index] ? { ...now, [index]: (now[index] ?? 0) + 1 } : now,
    );
    setRequest({ index, manual: true });
  };

  const toggle = () => {
    trackEvent("hero_motion_toggle", "hero", rotating ? "pause" : "play");
    setWanted(!rotating);
    setInsisted(!rotating);
    setRequest(null);
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected product work"
      onPointerOver={(e) =>
        setHovered(e.pointerType === "mouse" && (e.target as Element).closest("[data-hold]") !== null)
      }
      onPointerLeave={() => {
        setHovered(false);
        setInsisted(false);
      }}
      onFocus={(e) => {
        setFocused(e.target.matches(":focus-visible"));
        setInsisted(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative">
        {HERO_SCENES.map((scene, index) => {
          if (!attempts[index]) return null;
          const Layout = LAYOUTS[scene.id];
          return (
            <div
              key={`${scene.id}-${attempts[index]}`}
              ref={(el) => {
                scenes.current[index] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={scene.label}
              data-scene={scene.id}
              data-state={index === active ? "active" : index === previous ? "leaving" : "idle"}
              className={`hero-scene ${index === 0 ? "relative" : "absolute inset-0 flex items-center"}`}
            >
              <Layout scene={scene} />
            </div>
          );
        })}
      </div>

      <div data-needs-js="" className="mt-5 flex items-start gap-2 xs:gap-3 sm:gap-4 lg:mt-6">
        {reduce ? (
          // The served HTML is captured with reduced motion on. This keeps the
          // button's place in it, for visitors who are about to get the button.
          <span aria-hidden="true" className="h-11 w-11 shrink-0 motion-reduce:hidden" />
        ) : (
          <button
            type="button"
            onClick={toggle}
            aria-label={rotating ? "Pause the slideshow" : "Play the slideshow"}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15
                        text-white/70 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white ${RING}`}
          >
            {rotating ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
        <div role="group" aria-label="Choose what to show" className="flex min-w-0 flex-1 gap-1.5 xs:gap-2 sm:gap-3">
          {HERO_SCENES.map((scene, index) => {
            const isActive = index === active;
            return (
              <button
                key={scene.id}
                type="button"
                aria-current={isActive ? "true" : undefined}
                aria-busy={request?.manual && request.index === index ? true : undefined}
                onClick={() => select(index)}
                onPointerEnter={() => load(index)}
                className={`flex min-h-11 min-w-0 flex-auto flex-col gap-2 rounded pt-2 text-left text-[11px]
                            transition-colors xs:flex-1 xs:text-xs sm:text-sm ${isActive ? "font-medium text-white" : "text-white/60 hover:text-white"}
                            aria-busy:text-white motion-safe:aria-busy:animate-pulse ${RING}`}
              >
                <span aria-hidden="true" className="block h-0.5 w-full overflow-hidden rounded-full bg-white/20">
                  {isActive && (
                    <span
                      key={rotating ? "running" : "still"}
                      onAnimationEnd={() => {
                        const next = nextFrom(active, failed);
                        if (next === null) return setWanted(false);
                        load(next);
                        setRequest({ index: next, manual: false });
                      }}
                      style={{ animationPlayState: held ? "paused" : "running" }}
                      className={`block h-full bg-gradient-to-r from-blue-400 to-violet-400 ${
                        rotating ? "hero-progress" : ""
                      }`}
                    />
                  )}
                </span>
                {scene.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
};

export default HeroShowcase;
