import React from "react";
import { matchPath } from "react-router-dom";

/**
 * Code-split pages that can be fetched BEFORE React takes over the document.
 *
 * Every page ships a prerendered body, so a visitor is already reading by the
 * time the bundle arrives. `createRoot().render()` then replaced that body with
 * the Suspense spinner while the page's own chunk downloaded. Measured on
 * production 2026-12-22 (375px, Slow 4G, 4x CPU, visitor scrolled to 1200px):
 *
 *   /services/mobile-app-design   blank 3571-4193ms, scroll thrown back to 0
 *   /blog/one-person-or-a-team    blank 3361-4098ms, scroll thrown back to 0
 *   /project/herbalink            blank 3636-5688ms, scroll thrown back to 0
 *
 * The homepage was fine, because Index is not lazy. main.tsx now awaits
 * `preloadRoute()` first, so the finished page replaces the finished page.
 *
 * React.lazy alone cannot do this: it suspends for at least a tick even when
 * the import has already resolved, which is long enough to commit the spinner.
 * So a preloaded page renders its component directly.
 */
type Page = React.ComponentType;
type PageModule = { default: Page };

function lazyRoute(load: () => Promise<PageModule>) {
  let loaded: Page | null = null;
  const Lazy = React.lazy(load);

  const Route = () => {
    // Chosen once per mount: swapping types mid-life would remount the page.
    const [Component] = React.useState<React.ElementType>(() => loaded ?? Lazy);
    return <Component />;
  };

  return Object.assign(Route, {
    preload: async () => {
      loaded = (await load()).default;
    },
  });
}

export const Services = lazyRoute(() => import("@/pages/Services"));
export const ServiceLongformPage = lazyRoute(() => import("@/pages/ServiceLongformPage"));
export const About = lazyRoute(() => import("@/pages/About"));
export const Contact = lazyRoute(() => import("@/pages/Contact"));
export const Blog = lazyRoute(() => import("@/pages/Blog"));
export const BlogPost = lazyRoute(() => import("@/pages/BlogPost"));
export const Store = lazyRoute(() => import("@/pages/Store"));
export const ProjectDetail = lazyRoute(() => import("@/pages/ProjectDetail"));
export const UxUiDesign = lazyRoute(() => import("@/pages/services/UxUiDesign"));
export const MobileAppDesign = lazyRoute(() => import("@/pages/services/MobileAppDesign"));
export const WebDevelopment = lazyRoute(() => import("@/pages/services/WebDevelopment"));
export const StructuredHerbalinkCaseStudy = lazyRoute(
  () => import("@/pages/StructuredHerbalinkCaseStudy")
);
export const StructuredBusinessManagementCaseStudy = lazyRoute(
  () => import("@/pages/StructuredBusinessManagementCaseStudy")
);
export const ContentExport = lazyRoute(() => import("@/pages/ContentExport"));

/** Same paths as App.tsx, specific before generic. A page missing from this
    list still works; it only gets the spinner back. */
const PRELOADS: [path: string, page: { preload: () => Promise<void> }][] = [
  ["/project/herbalink", StructuredHerbalinkCaseStudy],
  ["/project/business-management", StructuredBusinessManagementCaseStudy],
  ["/project/:projectId", ProjectDetail],
  ["/services/ux-ui-design", UxUiDesign],
  ["/services/mobile-app-design", MobileAppDesign],
  ["/services/web-development", WebDevelopment],
  ["/services/:slug", ServiceLongformPage],
  ["/services", Services],
  ["/about", About],
  ["/contact", Contact],
  ["/store", Store],
  ["/blog", Blog],
  ["/blog/:slug", BlogPost],
];

/** Never rejects: if the chunk fails, React.lazy retries it on render. */
export async function preloadRoute(pathname: string): Promise<void> {
  const page = PRELOADS.find(([path]) => matchPath(path, pathname))?.[1];
  try {
    await page?.preload();
  } catch {
    // Fall through to the ordinary lazy path.
  }
}
