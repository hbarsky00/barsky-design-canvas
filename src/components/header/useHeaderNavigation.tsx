import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Move navLinks outside the hook to prevent new array reference on every render
const NAV_LINKS = [
  { name: "Case Studies", href: "#case-studies" },
  { name: "Services", href: "/services" },
  { name: "Store", href: "/store" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact Me", href: "/contact" },
];

/**
 * A bare `#section` in NAV_LINKS means "that section of the homepage".
 *
 * `<Link to="#case-studies">` resolves a fragment against the CURRENT
 * pathname, so on every route but `/` it rendered
 * `href="/project/herbalink#case-studies"` — a self-link to an anchor that
 * route does not have. The click handler masked it on left-click (it calls
 * `navigate('/', ...)` itself), so the visitors who actually hit the dead href
 * were the ones who cmd-clicked to keep the case study open, copied the link,
 * or crawled the page. Measured 2026-11-26 on production: following it landed
 * back on the same case study at scrollY 0, no target.
 *
 * `link.href` stays the bare `#id` everywhere else, because `handleLinkClick`
 * and `isLinkActive` both key off that convention.
 */
export const navHrefToUrl = (href: string) =>
  href.startsWith("#") ? `/${href}` : href;

export const useHeaderNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isIntentionalScrolling, setIsIntentionalScrolling] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = NAV_LINKS;
  /* `headerHidden` lived here: a complete auto-hide-on-scroll-down feature —
     state, a direction check against `lastYRef`, a menu-open reset, and an
     entry in this hook's return value — consumed by NOTHING. Grepped across
     all of src/ on 2026-12-02 (evening): the only occurrences were its own
     declaration, its two setters and the return key. `Header.tsx` destructures
     eight fields from this hook and `headerHidden` is not one of them; the
     header's visibility is decided solely by `shouldShowHeader`.

     Two costs, not one. A reader of this file believes the site hides its
     header on scroll — it does not, on any route. And `setHeaderHidden` ran on
     every scroll event past 120px, flipping on every change of scroll
     direction, so each flip re-rendered Header, Navigation and MobileMenu to
     produce no change on screen.

     Same family as `coverCaption` and `.min-touch`: built, plumbed, enforced,
     and rendered by no component. `lastYRef` and `isMenuOpenRef` went with it:
     the first existed only to feed the direction check, the second only to
     keep the removed setter from hiding an open menu. Nothing else read
     either. */

  // Check if we're on the homepage
  const isHomepage = location.pathname === '/';
  const isProjectPage = location.pathname.startsWith('/project/') || location.pathname.startsWith('/case-studies/');

  const scrollToSection = (sectionId: string) => {
    
    // First check if we're on the homepage
    if (location.pathname !== '/') {
      // If not on homepage, navigate there first with scrollTo state
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    
    // Set intentional scrolling flag
    setIsIntentionalScrolling(true);
    
    const getScrollTarget = (element: HTMLElement) => {
      const headerHeight = parseInt(
        getComputedStyle(document.documentElement)
          .getPropertyValue('--header-height')
          .trim() || '72',
        10
      );
      const mobileAdjustment = window.innerWidth < 768 ? 12 : 20;

      return Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - headerHeight - mobileAdjustment
      );
    };

    // Use window.scrollTo for consistent alignment with transformed/animated sections
    const attemptScroll = (retries = 3) => {
      const section = document.getElementById(sectionId);
      
      if (section) {
        window.scrollTo({
          top: getScrollTarget(section),
          behavior: 'smooth',
        });
        
        setIsMobileMenuOpen(false);
        
        // Clear intentional scrolling flag when scroll completes
        const handleScrollEnd = () => {
          setIsIntentionalScrolling(false);
          window.removeEventListener('scrollend', handleScrollEnd);
        };
        
        // Use scrollend event if available, otherwise fallback to timeout
        if ('onscrollend' in window) {
          window.addEventListener('scrollend', handleScrollEnd);
        } else {
          setTimeout(() => setIsIntentionalScrolling(false), 1000);
        }
      } else if (retries > 0) {
        // Element might not be rendered yet due to lazy loading, retry
        setTimeout(() => attemptScroll(retries - 1), 100);
      } else {
        setIsIntentionalScrolling(false);
      }
    };
    
    attemptScroll();
  };

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    // Handle external links (like the resume)
    if (href.startsWith('http')) {
      if (typeof window !== 'undefined') {
        window.open(href, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    
    if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      
      // Special handling for contact section
      if (sectionId === 'contact') {
        const isHomepage = location.pathname === '/';
        
        if (isHomepage) {
          // On homepage, scroll to contact form
          scrollToSection('contact');
        } else {
          // On other pages, navigate to contact page
          navigate('/contact');
        }
        return;
      }
      
      // For other anchor links, scroll to the section
      scrollToSection(sectionId);
    } else if (href === '/') {
      // For home link, go to homepage and scroll to top
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      navigate(href);
    } else {
      // For other routes like /services, just navigate
      navigate(href);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isLinkActive = (link: string) => {
    // External links should not be considered active
    if (link.startsWith('http')) {
      return false;
    }
    
    // Special case for home link
    if (link === "/") {
      return location.pathname === "/" && activeSection === "home";
    }
    
    // For about page
    if (link === "/about") {
      return location.pathname === "/about";
    }
    
    // For blog page
    if (link === "/blog") {
      return location.pathname === "/blog" || location.pathname.startsWith("/blog/");
    }
    
    // For store page
    if (link === "/store") {
      return location.pathname === "/store" || location.pathname.startsWith("/store/");
    }
    
    // For service page
    if (link === "/services") {
      return location.pathname === "/services" || location.pathname.startsWith("/services/");
    }
    
    /* Every other nav item marks its whole section, not just its index:
       /blog matches /blog/*, /services matches /services/*, /store matches
       /store/*. Case Studies was the one item that could not, because its
       section pages live under a different prefix (/project/*) while the nav
       item is the homepage anchor #case-studies — and on any route but /,
       the effect below sets activeSection to "". So all five case studies
       shipped with no aria-current anywhere in the header: measured
       2026-12-02, /project/{herbalink,dae-search,catchbuddy,email-creation-ai,
       business-management} returned zero marked nav links while /blog/<post>
       and /services/<page> both correctly marked their section.

       'page' rather than 'true' matches what /blog/<post> already emits for
       the /blog link — the same not-this-exact-page case. Worth knowing the
       distinction exists; consistency with the five routes already doing it
       beats introducing a second token for the sixth. */
    if (link === '#case-studies' && isProjectPage) {
      return true;
    }

    if (link.startsWith('#')) {
      const sectionId = link.substring(1);
      const isActive = activeSection === sectionId;
      return isActive;
    }
    
    // For other routes
    return location.pathname === link;
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight;

      // Set basic scroll state for background change
      setIsScrolled(scrollPosition > 50);
      
      // For project pages, always show the navigation
      if (isProjectPage) {
        setIsScrolledPastHero(true);
        return;
      }
      
      // For non-homepage routes, always show the logo
      if (!isHomepage) {
        setIsScrolledPastHero(true);
        return;
      }
      
      // For homepage: show header after the intro section ends, or after one
      // full screen, whichever comes first.
      //
      // Measured 2026-11-30 (evening), #intro's bottom as a multiple of the
      // viewport height: 1440x900 -> 1.00 screens, 768x1024 -> 1.35,
      // 390x844 -> 1.64, 375x812 -> 1.68. The intent ("don't cover the hero")
      // was written against the desktop number, where the two are the same
      // thing. On a phone the intro is 1361px tall in an 812px window, so the
      // homepage had no logo, no nav and no menu button for the first ~1.7
      // screens — and it is the only route that behaves this way; every other
      // one calls setIsScrolledPastHero(true) immediately above.
      //
      // Capping at heroHeight keeps the hero uncovered on every width (a full
      // viewport has gone past before the header arrives) and makes the phone
      // match the desktop rule instead of trailing it by two thirds of a
      // screen. heroHeight was already being computed and used by nothing.
      const introEl = typeof document !== 'undefined' ? document.getElementById('intro') : null;
      if (introEl) {
        const introBottom = introEl.offsetTop + introEl.offsetHeight;
        setIsScrolledPastHero(scrollPosition >= Math.min(introBottom - 10, heroHeight));
      } else {
        // Fallback: show after a small scroll
        setIsScrolledPastHero(scrollPosition > 120);
      }

      // Skip section detection during intentional scrolling to prevent conflicts
      if (isIntentionalScrolling) {
        return;
      }

      // Home section logic - set as active when near the top of the page
      if (location.pathname === '/' && scrollPosition < 200) {
        setActiveSection("home");
        return;
      }

      if (location.pathname === '/') {
        // Get all section elements that correspond to navigation links
        const sections = navLinks
          .filter(link => link.href.startsWith('#'))
          .map(link => ({
            id: link.href.substring(1),
            element: document.getElementById(link.href.substring(1))
          }));
        
        // Simple approach: find the section whose top is closest to the middle of the viewport
        let activeSection = "home";
        let closestDistance = Infinity;
        const viewportMiddle = window.innerHeight / 2;
        
        for (const { id, element } of sections) {
          if (element) {
            const rect = element.getBoundingClientRect();
            
            // Check if section is in viewport (at least partially visible)
            const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;
            
            if (isVisible) {
              // Calculate distance from section top to viewport middle
              const distanceFromMiddle = Math.abs(rect.top - viewportMiddle);
              
              // If this section is closer to the middle than our current best, use it
              if (distanceFromMiddle < closestDistance) {
                closestDistance = distanceFromMiddle;
                activeSection = id;
              }
            }
          }
        }
        
        setActiveSection(activeSection);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener("scroll", handleScroll);
      // Trigger once to set initial state
      handleScroll();
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [location.pathname, isHomepage, isProjectPage]);

  useEffect(() => {
    if (location.pathname === '/') {
      // Set to home by default when first loading the page
      setActiveSection("home");
      
      if (location.state && location.state.scrollTo) {
        setTimeout(() => {
          scrollToSection(location.state.scrollTo);
        }, 100);
      }
    } else {
      setActiveSection("");
      // For non-homepage routes, show logo immediately
      setIsScrolledPastHero(true);
    }
  }, [location.pathname, location.state]);

  return {
    isScrolled,
    isScrolledPastHero,
    activeSection,
    isMobileMenuOpen,
    navLinks,
    handleLinkClick,
    toggleMobileMenu,
    isLinkActive,
    setIsIntentionalScrolling,
    scrollToSection,
  };
};
