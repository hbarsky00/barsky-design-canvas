import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MessageSquareText } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { ConciergeMode } from "./contract";
import { EMPTY_BRIEF, type Brief } from "./brief";
import type { Exchange } from "./ConciergePanel";

type Panel = typeof import("./ConciergePanel").default;
const loadPanel = () => import("./ConciergePanel").then((m) => m.default);

/**
 * The one approved exception to the site's no-chatbot rule. See
 * docs/concierge-playbook.md.
 *
 * This file is on every page, so it holds only the button and the state that
 * has to survive closing the panel or changing page. The panel is loaded when
 * someone asks for it. It never opens itself.
 */
const Concierge: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const launcher = useRef<HTMLButtonElement>(null);
  const [Panel, setPanel] = useState<Panel | null>(null);
  const [open, setOpen] = useState(false);
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [brief, setBrief] = useState<Brief>(EMPTY_BRIEF);
  const [mode, setMode] = useState<ConciergeMode | null>(null);
  const covered = useCovered(pathname);
  // Focus returns to the button on close, even where it would be out of the way.
  const [holding, setHolding] = useState(false);

  const show = async () => {
    try {
      const Loaded = Panel ?? (await loadPanel());
      setPanel(() => Loaded);
      setOpen(true);
      trackEvent("concierge_open", "concierge", pathname);
    } catch {
      // A page left open across a deploy can ask for a file that is gone.
      navigate("/contact");
    }
  };

  const close = useCallback(() => {
    setHolding(true);
    setOpen(false);
  }, []);

  return (
    <>
      <button
        ref={launcher}
        type="button"
        /* Stripped by capture-prerendered-bodies: it does nothing without JS. */
        data-transient=""
        data-concierge-launcher=""
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Ask Barsky Design"
        onClick={show}
        onPointerEnter={() => void loadPanel().catch(() => {})}
        onBlur={() => setHolding(false)}
        className={cn(
          "fixed z-30 inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-border bg-white px-3.5 text-sm font-medium text-foreground shadow-md transition-colors duration-200 hover:border-primary/40 hover:text-primary sm:px-5",
          open || (covered && !holding) ? "invisible" : "visible",
        )}
        style={{
          // On the homepage the scroll-to-top button already has the corner.
          bottom: `calc(${pathname === "/" ? "5.25rem" : "1.5rem"} + env(safe-area-inset-bottom))`,
          right: "calc(1.5rem + env(safe-area-inset-right))",
        }}
      >
        <MessageSquareText className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Ask Barsky Design</span>
      </button>
      {Panel && (
        <Panel
          open={open}
          onClose={close}
          returnFocus={() => launcher.current?.focus({ preventScroll: true })}
          exchanges={exchanges}
          setExchanges={setExchanges}
          brief={brief}
          setBrief={setBrief}
          mode={mode}
          setMode={setMode}
        />
      )}
    </>
  );
};

/**
 * True when the button should step aside: the homepage prompt is up, the footer
 * has reached it, or someone is typing in the page on a phone, where the
 * keyboard leaves no spare room.
 */
const useCovered = (pathname: string) => {
  const [prompt, setPrompt] = useState(false);
  const [footer, setFooter] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => setPrompt((e as CustomEvent<boolean>).detail === true);
    const onScroll = () => {
      const top = document.querySelector("footer")?.getBoundingClientRect().top;
      setFooter(top !== undefined && top < window.innerHeight - 24);
    };
    const onFocus = () =>
      setTyping(
        window.innerWidth < 640 &&
          !!document.activeElement?.matches("input, textarea, select, [contenteditable=true]"),
      );
    const onBlur = () => window.setTimeout(onFocus);
    onScroll();
    window.addEventListener("engagement-prompt", onPrompt);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      window.removeEventListener("engagement-prompt", onPrompt);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
    };
  }, [pathname]);

  return prompt || footer || typing;
};

/** Nothing in here is worth losing the page over. */
class Contained extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const ContainedConcierge: React.FC = () =>
  import.meta.env.VITE_CONCIERGE === "off" ? null : (
    <Contained>
      <Concierge />
    </Contained>
  );

export default ContainedConcierge;
