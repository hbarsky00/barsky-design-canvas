
import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Github } from "lucide-react";
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-neutral-900 text-neutral-50 py-12" role="contentinfo" aria-label="Site footer">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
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
          
          <div>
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
              <li className="flex items-center gap-2">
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
