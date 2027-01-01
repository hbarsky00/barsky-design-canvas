import type { MouseEvent } from "react";

export const OPEN_CONCIERGE = "concierge-open";

/**
 * Put this on a link that says "Start a conversation" or "Start with a call". It opens the concierge.
 * The link keeps its address, so it still goes to the contact form in a new
 * tab, before the page's script has loaded, and when the concierge is off.
 */
export const openConcierge = (e: MouseEvent<HTMLAnchorElement>) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const request = new CustomEvent(OPEN_CONCIERGE, { cancelable: true, detail: e.currentTarget });
  // The concierge cancels the request to say it has taken it.
  if (!window.dispatchEvent(request)) e.preventDefault();
};
