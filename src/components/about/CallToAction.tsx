import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Mail, Phone } from 'lucide-react';
import { calendlyUrl, trackBookCall } from '@/lib/analytics';

/**
 * The closing block on /about.
 *
 * Every actionable thing in here was broken until 2026-12-04, on the page that
 * draws 2 of the site's 10 organic clicks a quarter and ranks at position 4.76:
 *
 *   - "Start a Project" called getElementById("contact") and scrolled to it.
 *     That element exists on the homepage, not here — /about has zero of them —
 *     so the primary call to action on the page did nothing at all when
 *     clicked. No navigation, no error, no scroll.
 *   - "Get Free Audit" opened /free-audit in a new tab. There is no such route
 *     in App.tsx, no rule for it in public/_redirects and no directory for it
 *     in dist. Live it answers 404. It was not an offer, it was a broken
 *     promise in a new tab.
 *   - The email read hello@barskydesign.pro, which is the FROM address in
 *     netlify/functions/notify-contact.js — what the site sends *from*, not an
 *     inbox anyone reads. Every other contact point on the site (Footer,
 *     ContactInformation, ContactForm, the Person schema) uses
 *     hbarsky01@gmail.com.
 *   - Both the email and the phone number were plain <span>s, so neither was
 *     clickable and the number was not tappable on a phone.
 *
 * Nothing here is a new offer. "Schedule a free consultation" is the same
 * Calendly action ContactInformation already runs, with the same
 * trackBookCall() event, so the two entry points stay comparable in GA4.
 */
const CallToAction: React.FC = () => {
  const openCalendly = () => {
    if (typeof window !== 'undefined') {
      window.open(calendlyUrl('about'), '_blank');
      trackBookCall('about');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      <div className="bg-gradient-to-r from-blue-700 to-purple-600 text-white rounded-2xl p-8 lg:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4 font-display">Ready to Transform Your Digital Experience?</h2>
        <p className="text-xl mb-8 opacity-90">
          Let's talk about what you're building and whether I'm the right person to build it.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" variant="elevated" asChild>
            <Link to="/contact">
              Start a Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>

          <Button size="lg" variant="on-dark" onClick={openCalendly}>
            <Calendar className="w-5 h-5 mr-2" />
            Schedule a free consultation
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm">
          <a
            href="mailto:hbarsky01@gmail.com"
            className="flex min-h-[44px] items-center gap-2 hover:underline"
          >
            <Mail className="w-4 h-4" />
            <span>hbarsky01@gmail.com</span>
          </a>
          <a
            href="tel:2016684754"
            className="flex min-h-[44px] items-center gap-2 hover:underline"
          >
            <Phone className="w-4 h-4" />
            <span>(201) 668-4754</span>
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default CallToAction;
