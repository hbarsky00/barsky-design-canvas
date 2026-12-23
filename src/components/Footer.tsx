
import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Github, Dribbble } from "lucide-react";

/**
 * The seven service pages, in the order /services lists them. Named here so
 * every page on the site links to each one; before 2026-12-22 the footer
 * offered only the hub and some of these had one inbound link.
 * check-internal-links fails the build if a path stops resolving.
 */
const SERVICE_LINKS = [
  { to: "/services/ai-product-design", label: "AI product design" },
  { to: "/services/design-systems", label: "Design systems" },
  { to: "/services/ux-strategy-research", label: "UX strategy & research" },
  { to: "/services/prototype-to-ship", label: "Prototype to ship" },
  { to: "/services/ux-ui-design", label: "Product design" },
  { to: "/services/mobile-app-design", label: "Mobile app design" },
  { to: "/services/web-development", label: "Web development" },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-neutral-900 text-neutral-50 py-12" role="contentinfo" aria-label="Site footer">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <div className="col-span-2 md:col-span-1">
            <h3 className="heading-card mb-6 text-neutral-50">
              Hiram <span className="text-blue-vibrant">Barsky</span>
            </h3>
            <p className="mb-6 leading-relaxed text-slate-50">
              I design and develop SaaS, web apps, mobile apps and internal tools — one person, from product design through React front end, database and launch.
            </p>
            <p className="nuclear-white text-sm text-slate-50">
              &copy; {currentYear} Hiram Barsky. All rights reserved.
            </p>
          </div>
          
          <nav aria-label="Footer navigation">
            <h4 className="text-lg heading-medium mb-6 text-neutral-50">Navigation</h4>
            <ul className="space-y-3" role="list">
              <li>
                <Link to="/" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Home
                </Link>
              </li>
              <li>
                {/* Was "Projects". The header calls this exact href "Case
                    Studies" on all 67 pages, the anchor it scrolls to is
                    #case-studies, and the section it lands on is the case
                    studies. Two names in the site's own fixed chrome for one
                    destination — measured 2026-12-02, 67 pages each. The
                    varied in-prose CTAs ("Get in touch", "Start a
                    conversation") are deliberate voice and were left alone;
                    this is the permanent furniture disagreeing with itself. */}
                <Link to="/#case-studies" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/services" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/store" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Store
                </Link>
              </li>
              <li>
                <Link to="/blog" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h4 className="text-lg heading-medium mb-6 text-neutral-50">Services</h4>
            <ul className="space-y-3" role="list">
              {SERVICE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1">
            <h4 className="text-lg heading-medium mb-6 text-neutral-50">Contact</h4>
            <ul className="space-y-3" role="list">
              <li className="flex items-center gap-2">
                <span className="text-blue-vibrant font-medium" aria-label="Email address">Email:</span>
                <a href="mailto:hbarsky01@gmail.com" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  hbarsky01@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-vibrant font-medium" aria-label="Phone number">Phone:</span>
                <a href="tel:2016684754" className="inline-flex min-h-11 items-center lg:min-h-6 text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 underline-offset-4 hover:underline focus:underline focus:outline-none rounded">
                  (201) 668-4754
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2 lg:min-h-6">
                <span className="text-blue-vibrant font-medium" aria-label="Location">Location:</span>
                <span className="text-neutral-50">Clifton, NJ · Remote</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="text-lg heading-medium mb-4 text-neutral-50">Connect</h4>
              <div className="flex items-center gap-2" role="list">
                <a href="https://www.linkedin.com/in/hiram-barsky" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 p-2 rounded focus:outline-none" aria-label="Connect on LinkedIn (opens in new tab)">
                  <Linkedin size={24} strokeWidth={2.5} />
                </a>
                <a href="https://github.com/hbarsky00" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 p-2 rounded focus:outline-none" aria-label="View GitHub profile (opens in new tab)">
                  <Github size={24} strokeWidth={2.5} />
                </a>
                {/* Dribbble added 2026-12-02 (evening) off a measurement, not a
                    preference. A web search for "Hiram Barsky product designer"
                    that day returned barskydesign.pro NOWHERE; the only result
                    linking the name to design work was
                    https://dribbble.com/barskydesign — HTTP 200, <title>
                    "Hiram Barsky | Dribbble", carrying an "Available for new
                    projects" banner. A profile outranks the site for the site
                    owner's own name, and the site neither linked it nor
                    claimed it in sameAs.

                    This link is half of the fix; the other half is the sameAs
                    entry in structuredDataUtils.ts, whose rule is that only
                    profiles the site itself links may appear there. So the
                    footer link comes first and the claim becomes
                    bidirectional, which is the part that helps an engine
                    resolve one entity instead of two. */}
                <a href="https://dribbble.com/barskydesign" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center text-neutral-50 hover:text-blue-vibrant focus:text-blue-vibrant transition-colors duration-300 p-2 rounded focus:outline-none" aria-label="View Dribbble profile (opens in new tab)">
                  <Dribbble size={24} strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 mt-12 pt-8 text-center text-neutral-200 text-sm">
          <p>Engineered with precision and passion</p>
        </div>
      </div>
    </footer>;
};
export default Footer;
