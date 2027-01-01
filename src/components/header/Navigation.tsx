
import React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { navHrefToUrl } from "./useHeaderNavigation";
import { Briefcase, User, Mail, BookOpen, ShoppingBag, Palette } from "lucide-react";

interface NavigationProps {
  links: Array<{ name: string; href: string }>;
  activeSection: string;
  handleLinkClick: (href: string) => void;
  isLinkActive: (link: string) => boolean;
}

const Navigation: React.FC<NavigationProps> = ({ 
  links, 
  handleLinkClick, 
  isLinkActive 
}) => {

  // Function to get the appropriate icon for each link
  const getIcon = (linkName: string) => {
    const iconProps = "h-4 w-4 mr-1 stroke-2 stroke-current fill-none";
    
    switch (linkName.toLowerCase()) {
      case "case studies":
        return <Briefcase className={iconProps} />;
      case "services":
        return <Palette className={iconProps} />;
      case "store":
        return <ShoppingBag className={iconProps} />;
      case "blog":
        return <BookOpen className={iconProps} />;
      case "about":
        return <User className={iconProps} />;
      case "contact me":
        return <Mail className={iconProps} />;
      default:
        return null;
    }
  };

  return (
    /* Four of the site's five nav landmarks name themselves — "Footer
       navigation", "Site navigation" (the mobile twin of this one),
       "Breadcrumb navigation", "Case study sections". This one, the primary
       desktop menu, was the only unnamed one, so a screen-reader user
       listing landmarks heard a bare "navigation" among two or three. Same
       name as the mobile menu because it is the same menu; only one of the
       two is ever in the accessibility tree (this one is display:none below
       lg, where the mobile panel takes over). */
    <nav aria-label="Site navigation" className="hidden lg:flex items-center space-x-6">
      {links.map((link) => {
        // For external links, use a regular anchor tag
        if (link.href.startsWith('http')) {
          return (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-clean flex items-center py-2.5 px-1 transition-colors duration-200 [[data-over-hero]_&]:text-white/80 [[data-over-hero]_&]:hover:!text-white"
            >
              {getIcon(link.name)}
              {link.name}
            </a>
          );
        }
        
        // For internal links, use the existing Link component
        return (
          <Link
            key={link.name}
            to={navHrefToUrl(link.href)}
            onClick={link.href.startsWith('#') ? (e) => {
              // For contact anchor, allow native anchor behavior (no preventDefault)
              if (link.href !== '#contact') {
                e.preventDefault();
                handleLinkClick(link.href);
              }
            } : undefined}
            /* Was aria-label={... ? 'Contact' : link.name}. For every link but
               one it restated the visible text; for "Contact Me" it shortened it
               to "Contact", which fails WCAG 2.5.3 Label in Name (Level A) on
               all 67 routes: a voice-control user saying the words on screen —
               "click Contact Me" — did not match the accessible name. The link
               text is already the name, so the attribute is deleted rather than
               corrected. Lucide icons render aria-hidden, so they add nothing. */
            /* The active page was marked by colour alone. isLinkActive already
               knows which one it is; aria-current says so to a screen reader. */
            aria-current={isLinkActive(link.href) ? 'page' : undefined}
            className={cn(
              "nav-link nav-clean flex items-center py-2.5 px-1 transition-colors duration-200 [[data-over-hero]_&]:text-white/80 [[data-over-hero]_&]:hover:!text-white",
              isLinkActive(link.href) && "active text-primary"
            )}
          >
            {getIcon(link.name)}
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navigation;
