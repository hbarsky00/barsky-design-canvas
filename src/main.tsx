
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionGlobalConfig } from "framer-motion";

import App from "./App.tsx";
import { preloadRoute } from "./routes/lazyRoutes";
import "./index.css";

// Only log startup, no aggressive cache clearing
console.log('🚀 App starting at:', new Date().toISOString());

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Deliberately createRoot, not hydrateRoot, even though the production HTML now
// ships a prerendered body (see scripts/capture-prerendered-bodies.ts).
//
// Every route in App.tsx is React.lazy behind a single Suspense. On first client
// render the route chunk hasn't loaded, so React renders the Suspense fallback —
// a spinner — while the prerendered markup is the finished page. That is a
// guaranteed mismatch, and hydrateRoot answered it with React #418 followed by
// #423: throw the server markup away and client-render anyway.
//
// So the work was happening regardless; hydrateRoot only added two console
// errors on top of it. createRoot does the same thing without pretending.
// Crawlers still get the real HTML, which is the point of prerendering here.
//
// The page's own chunk is awaited first, so the prerendered page stays on screen
// (and keeps the visitor's scroll position) until the finished page can replace
// it. Rendering straight away swapped it for a spinner; numbers in lazyRoutes.
//
// This is not hydration: the markup is still rebuilt. Real hydration also needs
// the captured bodies to match the first client render, which they do not.
preloadRoute(window.location.pathname).then(() => {
  // Entrances belong to content the visitor has not seen. On a landing they
  // have: the prerendered page is on screen, so playing them faded everything
  // in view to nothing and back for 540-920ms on nine of twelve routes measured
  // (2026-12-22). Skipped for the takeover only; sections further down and
  // every later navigation still animate.
  MotionGlobalConfig.skipAnimations = true;
  window.setTimeout(() => {
    MotionGlobalConfig.skipAnimations = false;
  }, 2000);

  // skipAnimations still paints each entrance's start state for a few frames
  // (hidden, 16 to 36px low) before jumping to the end. This class covers those
  // frames; the rule is inline in index.html.
  root.classList.add("taking-over");
  window.setTimeout(() => root.classList.remove("taking-over"), 1000);

  createRoot(root).render(app);
});
