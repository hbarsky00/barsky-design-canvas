import React, { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  EMPTY_BRIEF,
  STAGES,
  checkBrief,
  composeBrief,
  newReference,
  sendBrief,
  type Brief,
  type BriefErrors,
  type SendResult,
} from "./brief";

interface Props {
  brief: Brief;
  setBrief: React.Dispatch<React.SetStateAction<Brief>>;
  page: string;
  onLeave: () => void;
}

const primary =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 aria-disabled:opacity-70";
const secondary =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted aria-disabled:opacity-70";
const fieldClass =
  "w-full rounded-lg border bg-white px-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary";
const text = "!m-0 !text-left !text-[15px] !leading-relaxed";

/** Edit, then review exactly what will be sent, then send. Nothing skips a step. */
const BriefForm: React.FC<Props> = ({ brief, setBrief, page, onLeave }) => {
  const [step, setStep] = useState<"edit" | "review" | "sent">("edit");
  const [errors, setErrors] = useState<BriefErrors>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);
  const [message, setMessage] = useState<ReturnType<typeof composeBrief> | null>(null);
  const reference = useRef(newReference());
  const inFlight = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => heading.current?.focus(), [step]);

  const review = (e: React.FormEvent) => {
    e.preventDefault();
    const found = checkBrief(brief);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setMessage(composeBrief(brief, reference.current, page));
    setResult(null);
    setStep("review");
  };

  const send = async () => {
    if (!message || inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setResult(null);
    trackEvent("concierge_handoff_consented", "concierge");
    const outcome = await sendBrief(message);
    inFlight.current = false;
    setSending(false);
    setResult(outcome);
    if (outcome === "sent") {
      trackEvent("concierge_handoff_confirmed", "concierge");
      setBrief(EMPTY_BRIEF);
      setStep("sent");
    } else {
      trackEvent("concierge_handoff_failed", "concierge", outcome);
    }
  };

  const field = (name: keyof Brief) => ({
    id: `brief-${name}`,
    name,
    value: brief[name],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const { value } = e.target;
      setBrief((b) => ({ ...b, [name]: value }));
      if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }));
    },
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `brief-${name}-error` : undefined,
    className: cn(fieldClass, errors[name] ? "border-destructive" : "border-border"),
  });

  const title = (words: string) => (
    <h3
      ref={heading}
      tabIndex={-1}
      className="!m-0 !text-left !text-base font-semibold !leading-snug focus-visible:!outline-none"
    >
      {words}
    </h3>
  );

  if (step === "sent" && message) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        {title("Your brief is with Hiram")}
        <p className={cn(text, "!mt-2")}>
          The reply will go to <span className="break-all font-medium">{message.email}</span>. If you
          need to mention this brief, the reference is{" "}
          <span className="font-medium">{reference.current}</span>.
        </p>
        <button type="button" className={cn(primary, "mt-5")} onClick={onLeave}>
          Back to questions
        </button>
      </div>
    );
  }

  if (step === "review" && message) {
    return (
      <>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {title("Check this before it goes")}
          <dl className="!m-0 !mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[15px]">
            {(["name", "email", "subject"] as const).map((k) => (
              <React.Fragment key={k}>
                <dt className="capitalize text-muted-foreground">{k}</dt>
                <dd className="!m-0 break-words [overflow-wrap:anywhere]">{message[k]}</dd>
              </React.Fragment>
            ))}
          </dl>
          <p
            data-brief-message=""
            className={cn(
              text,
              "!mt-3 whitespace-pre-wrap rounded-lg border border-border bg-muted/40 p-3 [overflow-wrap:anywhere]",
            )}
          >
            {message.message}
          </p>
          <p className="!m-0 !mt-3 !text-left !text-[13px] !leading-relaxed text-muted-foreground">
            This is everything that will be sent. The rest of the chat isn't included. It is stored and
            emailed to Hiram the same way as the contact form.
          </p>
          <div role="alert">
            {(result === "failed" || result === "unknown") && (
              <p className={cn(text, "!mt-3 rounded-lg border border-destructive p-3")}>
                {result === "failed"
                  ? "That didn't send. Your brief is still here, so you can try again"
                  : "I can't tell whether that arrived. You can send it again with the same reference, so Hiram can spot a repeat"}
                , or email{" "}
                <a className="break-all text-primary underline" href="mailto:hbarsky01@gmail.com">
                  hbarsky01@gmail.com
                </a>
                .
              </p>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <button type="button" className={primary} onClick={send} aria-disabled={sending}>
            {sending ? "Sending…" : result ? "Send again" : "Send to Hiram"}
          </button>
          <button
            type="button"
            className={secondary}
            aria-disabled={sending}
            onClick={() => !sending && setStep("edit")}
          >
            Edit
          </button>
        </div>
      </>
    );
  }

  const label = "mb-1 block text-sm font-medium";
  const optional = <span className="font-normal text-muted-foreground"> (optional)</span>;
  const problem = (name: keyof Brief) =>
    errors[name] && (
      <p id={`brief-${name}-error`} className="!m-0 !mt-1 !text-left !text-[13px] text-destructive">
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} noValidate onSubmit={review} className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
        {title("Your brief")}
        <div>
          <label htmlFor="brief-name" className={label}>
            Name
          </label>
          <input {...field("name")} autoComplete="name" maxLength={120} className={cn(field("name").className, "h-11")} />
          {problem("name")}
        </div>
        <div>
          <label htmlFor="brief-email" className={label}>
            Email
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            maxLength={200}
            className={cn(field("email").className, "h-11")}
          />
          {problem("email")}
        </div>
        <div>
          <label htmlFor="brief-project" className={label}>
            What do you want to build or fix?
          </label>
          <textarea
            {...field("project")}
            rows={4}
            maxLength={3000}
            className={cn(field("project").className, "resize-y py-2.5 leading-6")}
          />
          {problem("project")}
        </div>
        <div>
          <label htmlFor="brief-stage" className={label}>
            Where is it now?{optional}
          </label>
          <select {...field("stage")} className={cn(field("stage").className, "h-11")}>
            <option value="">Choose one</option>
            {STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="brief-timeline" className={label}>
            Timeline{optional}
          </label>
          <input {...field("timeline")} maxLength={120} className={cn(field("timeline").className, "h-11")} />
        </div>
        <div>
          <label htmlFor="brief-budget" className={label}>
            Budget{optional}
          </label>
          <input {...field("budget")} maxLength={120} className={cn(field("budget").className, "h-11")} />
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <button type="submit" className={primary}>
          Review
        </button>
        <button type="button" className={secondary} onClick={onLeave}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default BriefForm;
