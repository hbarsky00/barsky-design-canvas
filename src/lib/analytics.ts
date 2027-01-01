
// Analytics utility to work with Google Analytics

// gtag is injected by the GA snippet in index.html, so TypeScript has no idea
// it exists. Every call below was an error the moment the typecheck started
// actually running — `npx tsc --noEmit` had been a silent no-op because the
// root tsconfig is a solution file with "files": [], which compiles nothing
// unless you point at a project. Declared here rather than cast at each call.
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'js' | 'set',
      targetIdOrDate: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

/**
 * Removed 2026-12-03: `trackPageView`.
 *
 * It called `gtag('config', 'G-VYKW0Y9K0T', { page_path, page_title })` -- the
 * Universal Analytics pattern, where re-running `config` was how you logged a
 * virtual pageview. GA4 does not work that way, and it had exactly two callers:
 * ScrollHandler (hardcoded '/') and Store (hardcoded '/store'). Two routes out
 * of 67.
 *
 * Measured on the deployed site before deleting it, rather than assumed, because
 * the risk ran both ways -- removing live tracking, or adding a duplicate hit.
 * Reading performance.getEntriesByType('resource') for /g/collect across a cold
 * load plus one in-app navigation:
 *
 *   en=page_view  dl=https://barskydesign.pro/          t=753ms
 *   en=page_view  dl=https://barskydesign.pro/contact   t=48623ms
 *
 * GA4 enhanced measurement already sends page_view on the initial load AND on
 * SPA history changes, so all 67 routes were always covered. And the homepage
 * sent ONE hit even though `config` appeared twice in dataLayer -- gtag
 * coalesced the second call, so this was never double-counting either. It was
 * contributing nothing except a hardcoded page_title ("Homepage - Hiram Barsky
 * Product Designer & Frontend Developer") that disagrees with the page's real
 * <title> ("Hiram Barsky - Product Designer & Front-End Developer"), giving GA4
 * two names for one page.
 *
 * If a genuine virtual pageview is ever needed, it is
 * `gtag('event', 'page_view', { page_location, page_title })`, never `config`.
 */

/**
 * Tracks a custom event in Google Analytics
 * @param action - The event action
 * @param category - The event category
 * @param label - The event label
 * @param value - The event value
 */
export const trackEvent = (
  action: string,
  category?: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

/**
 * Tracks user engagement with specific content
 * @param contentType - The type of content (e.g., 'project', 'blog')
 * @param contentId - The ID of the content
 * @param contentName - The name of the content
 */
export const trackContentEngagement = (
  contentType: string,
  contentId: string,
  contentName: string
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'content_engagement', {
      content_type: contentType,
      content_id: contentId,
      content_name: contentName
    });
  }
};

/**
 * Tracks form submissions
 * @param formName - The name of the form (e.g., 'contact', 'newsletter')
 * @param formSuccess - Whether the form submission was successful
 */
export const trackFormSubmission = (
  formName: string,
  formSuccess: boolean
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submission', {
      form_name: formName,
      form_success: formSuccess
    });
  }
};

/**
 * Every booking link goes through here. Since 2026-12-23 only the concierge
 * offers one. Before this, five components each held their own copy of the
 * bare Calendly URL, so a booking
 * could not be traced to the page that produced it in GA4 or in Calendly.
 * The UTM lands on the Calendly booking record; the event lands in GA4.
 */
export const CALENDLY_BASE = 'https://calendly.com/barskyuxdesignservices/30min';

export const calendlyUrl = (source: string) => {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  const q = new URLSearchParams({
    utm_source: 'barskydesign.pro',
    utm_medium: 'site',
    utm_campaign: source,
    utm_content: path,
  });
  return `${CALENDLY_BASE}?${q.toString()}`;
};

/**
 * `placement`, never `source`: GA4 reads an event parameter called `source` as
 * the visit's traffic source, so a visitor from Google who clicked to book was
 * filed under "concierge".
 */
export const trackBookCall = (placement: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'book_call_click', {
      placement,
      page_path: window.location.pathname,
    });
  }
};
