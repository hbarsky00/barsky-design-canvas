import React, { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, ArrowUpRight, RotateCcw, Square, X } from "lucide-react";
import { calendlyUrl, trackBookCall, trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { AskError, askConcierge, fetchMode, type AskFailure } from "./api";
import { EMPTY_BRIEF, type Brief } from "./brief";
import BriefForm from "./BriefForm";
import {
  MAX_QUESTION,
  MAX_TURNS,
  type ConciergeAction,
  type ConciergeMode,
  type ConciergeReply,
  type ConciergeTurn,
} from "./contract";

export interface Exchange {
  id: number;
  question: string;
  reply?: ConciergeReply;
  failure?: AskFailure | "stopped";
}

interface Props {
  open: boolean;
  onClose: () => void;
  returnFocus: () => void;
  exchanges: Exchange[];
  setExchanges: React.Dispatch<React.SetStateAction<Exchange[]>>;
  brief: Brief;
  setBrief: React.Dispatch<React.SetStateAction<Brief>>;
  mode: ConciergeMode | null;
  setMode: (mode: ConciergeMode) => void;
}

const STARTERS = [
  "Can you build my app?",
  "How much does a website cost?",
  "How does your process work?",
  "Show me relevant work",
  "Talk to Hiram",
];

const FAILURES: Record<NonNullable<Exchange["failure"]>, string> = {
  busy: "That's a lot of questions in a short time. Wait a minute, then try again.",
  unavailable: "I couldn't get an answer just now. Try again, or write to Hiram directly.",
  stopped: "Stopped. You can ask again or try a different question.",
};

const linkButton =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 text-left text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary";
const iconButton =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

const ConciergePanel: React.FC<Props> = ({
  open,
  onClose,
  returnFocus,
  exchanges,
  setExchanges,
  brief,
  setBrief,
  mode,
  setMode,
}) => {
  const isMobile = useIsPhone();
  const { pathname } = useLocation();
  const content = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const latest = useRef<HTMLLIElement>(null);
  const request = useRef<AbortController | null>(null);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<number | null>(null);
  const [writing, setWriting] = useState(false);
  const [spoken, setSpoken] = useState("");
  const viewport = useVisibleArea(open && isMobile);

  useEffect(() => {
    if (open && !mode) void fetchMode().then(setMode);
  }, [open, mode, setMode]);

  // The question goes to the top of the list, so a long answer starts in view.
  useEffect(() => {
    // Not scrollIntoView: that also scrolls the panel around the list.
    const list = scroller.current;
    const item = latest.current;
    if (!open || writing || !list || !item) return;
    list.scrollTop += item.getBoundingClientRect().top - list.getBoundingClientRect().top;
  }, [exchanges, open, writing]);

  // For when the control that was just used is about to disappear.
  const settleFocus = () => (isMobile ? title : input).current?.focus({ preventScroll: true });

  const ask = async (text: string, retry?: number) => {
    const question = text.trim();
    if (!question || pending !== null) return;
    const id = retry ?? Date.now();
    const history: ConciergeTurn[] = exchanges
      .filter((e) => e.reply)
      .flatMap((e) => [
        { role: "user" as const, content: e.question },
        { role: "assistant" as const, content: e.reply!.answer },
      ]);
    const settle = (result: Partial<Exchange>) =>
      setExchanges((all) => all.map((e) => (e.id === id ? { id, question, ...result } : e)));

    if (retry) settle({});
    else {
      setExchanges((all) => [...all, { id, question }]);
      setDraft("");
      trackEvent("concierge_question_submitted", "concierge");
    }
    setSpoken("");
    setPending(id);
    const controller = new AbortController();
    request.current = controller;
    try {
      const reply = await askConcierge(
        [...history, { role: "user" as const, content: question }].slice(-MAX_TURNS),
        controller.signal,
      );
      if (request.current !== controller) return;
      settle({ reply });
      setMode(reply.mode === "ai" ? "ai" : (mode ?? "guided"));
      setSpoken(reply.answer);
      trackEvent(
        reply.intent === "unknown" ? "concierge_fallback_shown" : "concierge_grounded_answer",
        "concierge",
        reply.intent,
      );
    } catch (error) {
      if (request.current !== controller) return;
      const failure = controller.signal.aborted
        ? "stopped"
        : error instanceof AskError
          ? error.reason
          : "unavailable";
      settle({ failure });
      setSpoken(FAILURES[failure]);
      if (failure !== "stopped") trackEvent("concierge_fallback_shown", "concierge", failure);
    }
    request.current = null;
    setPending(null);
  };

  const startOver = () => {
    request.current?.abort();
    request.current = null;
    setPending(null);
    setExchanges([]);
    setBrief(EMPTY_BRIEF);
    setDraft("");
    setSpoken("Conversation cleared.");
    settleFocus();
  };

  const startBrief = () => {
    // Only what they said about the project. Asking for Hiram is not a
    // brief, and anything turned away (private data, off topic) is "other".
    const said = exchanges
      .filter((e) => e.reply && !["other", "unknown", "contact"].includes(e.reply.intent))
      .map((e) => e.question)
      .filter((q) => !STARTERS.includes(q));
    setBrief((b) => ({ ...b, project: b.project || said.join("\n") }));
    setWriting(true);
    trackEvent("concierge_handoff_started", "concierge");
  };

  const follow = (action: ConciergeAction) => {
    trackEvent("concierge_link_clicked", "concierge", action.id);
    if (isMobile) onClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()} modal={isMobile}>
      <Dialog.Portal>
        <Dialog.Content
          ref={content}
          data-concierge-panel=""
          aria-describedby="concierge-disclosure"
          onOpenAutoFocus={(e) => {
            // On a phone the field would raise the keyboard over the suggestions.
            e.preventDefault();
            (isMobile ? title : input).current?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocus();
          }}
          // On desktop the page stays usable beside the panel.
          onInteractOutside={(e) => !isMobile && e.preventDefault()}
          onEscapeKeyDown={(e) => {
            if (!content.current?.contains(document.activeElement)) e.preventDefault();
          }}
          style={viewport}
          className={cn(
            "fixed z-[60] flex flex-col overflow-hidden bg-white text-foreground focus:outline-none",
            isMobile
              ? "inset-x-0 top-0 h-dvh"
              : "bottom-6 right-6 h-[min(40rem,calc(100dvh-3rem))] w-[25rem] rounded-xl border border-border shadow-xl motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-200",
          )}
        >
          <header className="flex shrink-0 items-start gap-1 border-b border-border py-3 pl-5 pr-2">
            <div className="min-w-0 flex-1 pt-2">
              <Dialog.Title
                ref={title}
                tabIndex={-1}
                className="!m-0 !text-left font-display !text-xl font-semibold !leading-tight focus-visible:!outline-none"
              >
                {writing ? "Write to Hiram" : "Ask Barsky Design"}
              </Dialog.Title>
              <p
                id="concierge-disclosure"
                className="!m-0 !mt-1 !text-left !text-xs !leading-relaxed text-muted-foreground"
              >
                {writing
                  ? "You check everything before it goes to Hiram."
                  : mode === "ai"
                    ? "An AI assistant, not Hiram. It can get things wrong. An AI provider processes your questions, and this site doesn't save them."
                    : "An automated assistant, not Hiram. This site doesn't save your questions."}
              </p>
            </div>
            {exchanges.length > 0 && !writing && (
              <button type="button" className={iconButton} onClick={startOver} aria-label="Start over">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <Dialog.Close className={iconButton} aria-label="Close">
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </header>

          {writing ? (
            <BriefForm
              brief={brief}
              setBrief={setBrief}
              page={pathname}
              onLeave={() => {
                setWriting(false);
                window.setTimeout(() => (isMobile ? title : input).current?.focus());
              }}
            />
          ) : (
            <>
              <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
                {exchanges.length === 0 ? (
                  <div className="py-5">
                    <p className="!m-0 !text-left !text-base !leading-relaxed">
                      Ask about services, process or past work, or describe what you want to build.
                    </p>
                    <ul className="!m-0 !mt-4 flex list-none flex-col items-start gap-2 !p-0">
                      {STARTERS.map((s) => (
                        <li key={s} className="!m-0">
                          <button type="button" className={linkButton} onClick={() => {
                              void ask(s);
                              settleFocus();
                            }}>
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <ol className="!m-0 list-none !p-0" aria-label="Conversation">
                    {exchanges.map((e, i) => (
                      <li
                        key={e.id}
                        ref={i === exchanges.length - 1 ? latest : undefined}
                        className="!m-0 py-4"
                      >
                        <p className="!m-0 !ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-lg bg-primary/10 px-3.5 py-2.5 !text-left !text-[15px] !leading-normal">
                          <span className="sr-only">You asked: </span>
                          {e.question}
                        </p>
                        {e.id === pending && (
                          <p className="!m-0 !mt-4 !text-left !text-[15px] text-muted-foreground motion-safe:animate-pulse">
                            Finding an answer…
                          </p>
                        )}
                        {e.reply && (
                          <>
                            <p className="!m-0 !mt-4 whitespace-pre-line break-words !text-left !text-[15px] !leading-relaxed">
                              {e.reply.answer}
                            </p>
                            <Actions
                              actions={e.reply.actions}
                              onFollow={follow}
                              onBrief={startBrief}
                              onClose={onClose}
                            />
                          </>
                        )}
                        {e.failure && (
                          <>
                            <p className="!m-0 !mt-4 !text-left !text-[15px] !leading-relaxed">
                              {FAILURES[e.failure]}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                className={linkButton}
                                disabled={pending !== null}
                                onClick={() => {
                                  void ask(e.question, e.id);
                                  settleFocus();
                                }}
                              >
                                Try again
                              </button>
                              {e.failure !== "stopped" && (
                                <button type="button" className={linkButton} onClick={startBrief}>
                                  Write Hiram a brief
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <form
                className="shrink-0 border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
                onSubmit={(e) => {
                  e.preventDefault();
                  void ask(draft);
                }}
              >
                <div className="flex items-end gap-2 rounded-lg border border-border bg-white p-1 pl-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary">
                  <label htmlFor="concierge-question" className="sr-only">
                    Your question
                  </label>
                  <textarea
                    id="concierge-question"
                    ref={input}
                    rows={1}
                    value={draft}
                    maxLength={MAX_QUESTION}
                    placeholder="Ask a question"
                    enterKeyHint="send"
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        void ask(draft);
                      }
                    }}
                    className="max-h-28 min-h-11 flex-1 resize-none border-0 bg-transparent py-2.5 text-base leading-6 text-foreground placeholder:text-muted-foreground focus-visible:!outline-none [field-sizing:content]"
                  />
                  {pending !== null ? (
                    <button
                      type="button"
                      onClick={() => {
                        request.current?.abort();
                        input.current?.focus();
                      }}
                      aria-label="Stop"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-foreground text-white"
                    >
                      <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      aria-label="Ask"
                      aria-disabled={!draft.trim()}
                      className={cn(
                        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors",
                        draft.trim() ? "bg-primary text-white" : "bg-muted text-muted-foreground",
                      )}
                    >
                      <ArrowUp className="h-5 w-5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                {draft.length > MAX_QUESTION - 100 && (
                  <p className="!m-0 !mt-1.5 !text-left !text-xs text-muted-foreground">
                    {MAX_QUESTION - draft.length} characters left
                  </p>
                )}
              </form>
            </>
          )}
          <p className="sr-only" role="status">
            {spoken}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const Actions: React.FC<{
  actions: ConciergeAction[];
  onFollow: (action: ConciergeAction) => void;
  onBrief: () => void;
  onClose: () => void;
}> = ({ actions, onFollow, onBrief, onClose }) => (
  <div className="mt-3 flex flex-wrap gap-2">
    {actions.map((a) => {
      if (a.type === "handoff") {
        return (
          <button key={a.id} type="button" className={linkButton} onClick={onBrief}>
            {a.label}
          </button>
        );
      }
      if (a.type === "close") {
        return (
          <button key={a.id} type="button" className={linkButton} onClick={onClose}>
            {a.label}
          </button>
        );
      }
      if (a.type === "book") {
        return (
          <a
            key={a.id}
            className={linkButton}
            href={calendlyUrl("concierge")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBookCall("concierge")}
          >
            {a.label}
            <NewTab />
          </a>
        );
      }
      if (a.type === "contact") {
        return (
          <Link key={a.id} className={linkButton} to="/contact" onClick={() => onFollow(a)}>
            {a.label}
          </Link>
        );
      }
      const link = a as Extract<ConciergeAction, { type: "link" }>;
      const outside = !link.href.startsWith("/");
      const body = link.note ? (
        <>
          {link.image && (
            <img
              src={link.image}
              alt=""
              width={88}
              height={66}
              loading="lazy"
              decoding="async"
              className="h-[66px] w-[88px] shrink-0 rounded-md border border-border object-cover object-top"
            />
          )}
          <span className="min-w-0">
            <span className="flex items-center gap-1 text-[15px] font-semibold">
              {a.label}
              {outside && <NewTab />}
            </span>
            <span className="mt-0.5 block text-[13px] font-normal leading-snug text-muted-foreground">
              {link.note}
            </span>
          </span>
        </>
      ) : (
        a.label
      );
      const className = link.note
        ? "flex w-full items-center gap-3 rounded-lg border border-border bg-white p-2 pr-3 text-left text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        : linkButton;
      return outside ? (
        <a
          key={a.id}
          className={className}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onFollow(a)}
        >
          {body}
        </a>
      ) : (
        <Link key={a.id} className={className} to={link.href} onClick={() => onFollow(a)}>
          {body}
        </Link>
      );
    })}
  </div>
);

const NewTab = () => (
  <>
    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    <span className="sr-only">(opens in a new tab)</span>
  </>
);

/**
 * A full-screen sheet on phones, a panel beside the page on anything wider. The
 * site's useIsMobile starts out false and switches at 1024px; this has to be
 * right on the first render, because it decides whether the dialog is modal.
 */
const useIsPhone = () => {
  const [query] = useState(() => window.matchMedia("(max-width: 639px)"));
  const [phone, setPhone] = useState(query.matches);
  useEffect(() => {
    const update = () => setPhone(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [query]);
  return phone;
};

/**
 * iOS does not shrink fixed elements when the keyboard opens, which leaves the
 * question field behind it. Follow the part of the screen that is visible.
 */
const useVisibleArea = (active: boolean): React.CSSProperties | undefined => {
  const [area, setArea] = useState<React.CSSProperties>();
  useEffect(() => {
    const v = window.visualViewport;
    if (!active || !v) return setArea(undefined);
    // Pinch-zoom changes the same numbers; leave the panel alone then.
    const update = () => v.scale === 1 && setArea({ top: v.offsetTop, height: v.height });
    update();
    v.addEventListener("resize", update);
    v.addEventListener("scroll", update);
    return () => {
      v.removeEventListener("resize", update);
      v.removeEventListener("scroll", update);
    };
  }, [active]);
  return area;
};

export default ConciergePanel;
