import React from "react";
import { cn } from "@/lib/utils";
import { useHeaderNavigation } from "./header/useHeaderNavigation";
import MobileMenu from "./header/MobileMenu";
import Navigation from "./header/Navigation";

import ProfileAvatar from "./header/ProfileAvatar";
import { useLocation, Link } from "react-router-dom";

const Header: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const {
    isScrolled,
    isScrolledPastHero,
    activeSection,
    navLinks,
    isMobileMenuOpen,
    handleLinkClick,
    toggleMobileMenu,
    isLinkActive,
  } = useHeaderNavigation();

  /* Two dead things removed 2026-12-02 (evening).

     `const isMobile = useIsMobile()` was read by nothing in this file — grep
     for `isMobile` found only `isMobileMenuOpen` and the prop passed to
     MobileMenu. `useIsMobile` subscribes to a width media query and sets state
     on every crossing of the breakpoint, so this was a resize listener and a
     re-render per crossing, feeding a variable no JSX consulted. It is also
     the exact shape of the footer defect found on 2026-12-01: asking the
     screen's width a question the layout answers in CSS.

     `const shouldShowLogo = true` with a comment describing a condition —
     "not on homepage (immediate) OR on homepage after scrolling past hero" —
     that the value had stopped expressing. The logo is unconditional; the
     header it sits in is what hides. A constant that is always true, guarding
     JSX, under a comment that says otherwise, is how the next reader comes to
     believe a behaviour the site does not have. */

  // Hide header on homepage until scrolled past hero
  const shouldShowHeader = !isHomePage || isScrolledPastHero;

  const headerRef = React.useRef<HTMLElement | null>(null);

  /* `inert` while the header is hidden — WCAG 2.4.7 Focus Visible.

     The class list below hides the homepage header by taking it off-screen
     (`-translate-y-full opacity-0`), and the comment there, from 2026-11-26,
     says that removes both the hit-testability and the "tab stops before any
     content". It removed the first and not the second. A transform moves an
     element visually; it does not take it out of the tab order.

     Measured 2026-12-04 on the built homepage, Tab pressed from scrollY 0:

       1440px  stop  1  "Skip to main content"   effOpacity 1  on screen
               stops 2-8  Go to homepage / Case Studies / Services / Store /
                          Blog / About / Contact Me
                          effOpacity 0, onScreen false, scrollY stays 0
               stop  9  "See My Work"            effOpacity 1  on screen
        390px  stops 2-3  Go to homepage, Open navigation menu — same

     Because the header is `position: fixed`, the browser cannot scroll those
     stops into view either, so a keyboard user presses Tab seven times with
     the focus ring nowhere on screen before reaching anything visible. This
     is homepage-only — `/services`, `/blog` and the case studies show the
     header from scrollY 0, which is why no route-wide sweep ever caught it.
     Reproduced identically on production before being fixed here.

     `inert` is the native answer: it removes the subtree from the tab order
     and from hit-testing in one attribute, and lifts the moment the header
     reveals. Set imperatively on the ref that already exists here because
     React 18 does not type `inert` as a JSX attribute. */
  React.useEffect(() => {
    const el = headerRef.current;
    if (el) el.inert = !shouldShowHeader;
  }, [shouldShowHeader]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const updateVar = () => {
      if (typeof document === 'undefined') return;
      const h = headerRef.current?.offsetHeight || 64;
      if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--header-height', `${h}px`);
      }
    };
    updateVar();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateVar);
      return () => window.removeEventListener('resize', updateVar);
    }
  }, [isScrolled]);

  return (
    <>
      {/* Skip link — WCAG 2.4.1 Bypass Blocks (Level A). Every page opened with
          ~7 nav links before any content, with no way past them by keyboard.
          Visually hidden until it takes focus, which is the first Tab stop.

          The link existed and still skipped nothing. Measured on three routes
          (2026-12-01 evening): Tab lands here, Enter sets `location.hash` to
          `#main-content` — and `document.activeElement` is still `<body>`,
          because a `<main>` is not focusable and a fragment jump only moves
          focus to an element that *can* take it. The very next Tab therefore
          went back into the header nav. Four of the ~7 links it exists to
          bypass were still in the way.

          Fixed here rather than by adding `tabIndex={-1}` to all thirteen
          `#main-content` landmarks: one handler covers every page and any page
          added later. `href` stays for the no-JS case and for the visible
          URL. `tabIndex = -1` makes the landmark programmatically focusable
          without putting it in the tab order; the outline is suppressed
          because `<main>` is not a control and a ring around the whole page
          reads as a rendering fault rather than a cue. */}
      <a
        href="#main-content"
        onClick={(event) => {
          const main = document.getElementById('main-content');
          if (!main) return;
          event.preventDefault();
          main.tabIndex = -1;
          main.style.outline = 'none';
          main.focus();
          main.scrollIntoView({ block: 'start', behavior: 'auto' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]
                   focus:rounded focus:bg-background focus:px-4 focus:py-2
                   focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header ref={headerRef} className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        "pointer-events-auto",
        "py-3 sm:py-4",
        "bg-background border-b border-border shadow-sm",
        /* The hidden state must leave the viewport, not just fade out. A stray
           `md:translate-y-0` used to win over `-translate-y-full` at >=768px
           while `opacity-0` had no md variant, so on the homepage the header sat
           at top:0 fully transparent and fully hit-testable: measured 2026-11-26,
           elementFromPoint(720, 30) returned a nav-link at 1440px and the
           "Open navigation menu" button at 768px — invisible controls over the
           hero, and tab stops before any content. Off-screen costs nothing
           visually (it was already invisible) and removes both. */
        shouldShowHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn("flex justify-between items-center", "h-16 sm:h-18")}>
          <div className="flex items-center justify-start min-w-0 flex-1">
            <div className="transition-opacity duration-300">
              <ProfileAvatar />
            </div>
          </div>

          <Navigation 
            links={navLinks}
            activeSection={activeSection}
            handleLinkClick={handleLinkClick}
            isLinkActive={isLinkActive}
          />

          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <div className="lg:hidden">
              <MobileMenu 
                links={navLinks} 
                isMobileMenuOpen={isMobileMenuOpen} 
                toggleMobileMenu={toggleMobileMenu} 
                handleLinkClick={handleLinkClick} 
                isLinkActive={isLinkActive} 
              />
            </div>
          </div>
        </div>
      </div>
    </header>

    </>
  );
};
export default Header;