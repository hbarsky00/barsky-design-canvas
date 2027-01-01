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

  /* On the homepage the header sits over the dark hero as a slim dark bar, then
     becomes the usual white one once the hero has gone by. Until 2027-01-01 it
     was hidden there, so the first screen had no menu by mouse, touch or
     keyboard. `data-over-hero` is what the badge, the links, the menu button and
     the concierge button restyle themselves from. */
  const overHero = isHomePage && !isScrolledPastHero;

  const headerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    // The slim bar is never the header an anchor jump lands under.
    if (typeof window === 'undefined' || overHero) return;
    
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
  }, [isScrolled, overHero]);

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
      <header ref={headerRef} data-over-hero={overHero ? "" : undefined} className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300",
        // The transform makes this the box the phone menu is placed against.
        "pointer-events-auto translate-y-0 transform",
        overHero
          ? "border-white/10 bg-slate-950/85 backdrop-blur-md"
          : "border-border bg-background py-3 shadow-sm sm:py-4",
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

          {/* The width on large screens is the concierge button's place. */}
          <div className={cn("flex items-center gap-3", overHero && "lg:w-16 xl:w-52")}>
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