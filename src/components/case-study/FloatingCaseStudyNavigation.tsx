import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, ArrowUp } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

interface NavItem {
  label: string;
  anchor: string;
}

interface FloatingCaseStudyNavigationProps {
  navigation: NavItem[];
  activeSection: string;
  onSectionClick: (anchor: string) => void;
}

const FloatingCaseStudyNavigation: React.FC<FloatingCaseStudyNavigationProps> = ({
  navigation,
  activeSection,
  onSectionClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  // Lock background scroll on mobile when drawer is open
  useEffect(() => {
    if (!isMobile) return;
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, isMobile]);

  const handleSectionClick = (anchor: string) => {
    onSectionClick(anchor);
    setIsOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  /* This control is `fixed`, so at the bottom of the page it parked itself on
     top of the footer. At 375px the "Sections" pill covered the middle of
     "Engineered with precision and passion" — the contrast walk read that
     overlap as neutral-200 on the pill's grey, 1.80:1, and it was right: the
     words underneath are genuinely unreadable there.

     Once the footer is on screen the reader has reached the end and a jump-to-
     section control has nothing left to offer, so it stands down.
     `visibility: hidden` rather than a fade: it also takes the trigger out of
     the tab order, and nothing moves, so there is no motion to suppress under
     prefers-reduced-motion. (A `transition-opacity` + `opacity-0` version was
     tried first and measured — computed opacity stayed 1 on the live page, so
     the fade never ran and only `invisible` was doing the work. Dead code
     removed rather than left in looking load-bearing.) */
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: '0px 0px -8px 0px' }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  // An open drawer stays open even if the footer scrolls in behind it.
  const hidden = footerVisible && !isOpen;

  const activeIndex = navigation.findIndex(item => item.anchor === activeSection);
  const progress = activeIndex >= 0 ? ((activeIndex + 1) / navigation.length) * 100 : 0;

  return (
    <div
      className={`fixed bottom-6 left-4 z-50 flex items-center gap-2 ${
        hidden ? 'invisible pointer-events-none' : ''
      }`}
      aria-hidden={hidden || undefined}
    >
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          <motion.button
            className="relative bg-primary text-primary-foreground rounded-full p-3 shadow-lg border border-border/20 backdrop-blur-sm"
            aria-label={
              activeIndex >= 0
                ? `Open sections (${activeIndex + 1} of ${navigation.length})`
                : "Open sections"
            }
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Progress ring. Decorative: the reading position it shows is in
                the button's aria-label, so the graphic itself is hidden. */}
            <svg aria-hidden="true" className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.2"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={`${2 * Math.PI * 20}`}
                strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
                className="transition-all duration-300"
              />
            </svg>
            <Menu aria-hidden="true" className="h-5 w-5 relative z-10" />
          </motion.button>
        </DrawerTrigger>
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative inline-flex items-center gap-2 bg-muted/60 text-muted-foreground rounded-full px-3 py-1.5 border border-border/40 backdrop-blur-sm before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          aria-label="Open sections"
        >
          <span className="text-sm font-medium">Sections</span>
        </motion.button>
        
        <DrawerContent className={isMobile ? "max-h-[90dvh] flex flex-col" : "max-h-[70vh]"}>
          <DrawerHeader className="flex-shrink-0">
            <DrawerTitle className="text-center">Sections</DrawerTitle>
          </DrawerHeader>
          
          <div className={isMobile ? "flex-1 min-h-0 flex flex-col" : "px-4 pb-4"}>
            <div className={
              isMobile 
                ? "flex-1 overflow-y-auto overscroll-contain px-4 pb-4 space-y-2 scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent" 
                : "space-y-2 md:space-y-0 md:grid md:grid-cols-2 md:gap-2"
            } style={isMobile ? { WebkitOverflowScrolling: 'touch' } : undefined}>
              {navigation.map((item, index) => (
                <motion.button
                  key={item.anchor}
                  onClick={() => handleSectionClick(item.anchor)}
                  className={`w-full text-left p-4 md:p-3 rounded-lg transition-all duration-200 flex items-center justify-between min-h-[44px] ${
                    activeSection === item.anchor
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-foreground hover:bg-muted"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="font-medium">{item.label}</span>
                  {activeSection === item.anchor && (
                    <div className="w-2 h-2 rounded-full bg-current" />
                  )}
                </motion.button>
              ))}
              
              <motion.button
                onClick={scrollToTop}
                className="w-full text-left p-4 md:p-3 rounded-lg bg-secondary/50 text-secondary-foreground hover:bg-secondary transition-all duration-200 flex items-center justify-between mt-4 md:col-span-2 min-h-[44px]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navigation.length * 0.1 }}
              >
                <span className="font-medium">Back to Top</span>
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default FloatingCaseStudyNavigation;