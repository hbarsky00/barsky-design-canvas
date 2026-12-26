
import React from 'react';
import { motion } from 'framer-motion';

const PersonalStory: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <div className="text-center mb-12">
        {/* Was "About Hiram Barsky - UX/UI Designer & AI Developer". That H1
            contradicted two things on its own page: the Person schema injected
            into this same document says jobTitle "Product Designer &
            Front-End Developer", and the paragraph immediately below already
            states the settled positioning. The 2026-11-16 honesty sweep
            retired this exact "AI Developer" identity claim from the footer,
            this file's intro paragraph, WorkingWithMe, ScrollEngagement and
            SeoFaqSection -- the H1 was missed, so the most prominent identity
            line on the About page kept the retired wording for 13 days.
            Now byte-identical to SEO_CONSTANTS.SITE_NAME's job title. */}
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
          About Hiram Barsky — Product Designer &amp; <span className="whitespace-nowrap">Front-End</span> Developer
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto text-pretty">
          Independent product designer and developer. I design and build SaaS, web apps,
          mobile apps and internal tools end to end — 15+ years across fintech, healthcare
          and pharma.
        </p>
      </div>
      
      <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 font-display">My Story</h2>
        <div className="prose max-w-measure">
          {/* Rewritten 2026-11-29. These two paragraphs were the last of the
              retired positioning left anywhere on the site: "my passion now is
              for integrating generative AI", "I help businesses harness AI to
              boost engagement, conversions, and real-world impact", "AI isn't
              just hype -- it's a game-changer". The 2026-11-16 honesty sweep
              fixed this file's intro paragraph and left the body, so after the
              H1 above was corrected the page said one thing in its heading and
              the opposite two inches below it.

              Nothing here is invented. "One person, end to end" and the list of
              disciplines are the same claim the homepage About section makes;
              the five live products are the ones linked from this site. No
              metric, client, timeline or rate is asserted. */}
          <p className="text-gray-700 leading-relaxed mb-6">
            With 15+ years in product design, I've seen digital products transform—from simple
            static sites to intelligent, dynamic platforms. My roots are in classic UX, and that
            is still the part that decides whether anything built on top of it works.
          </p>
          <p className="text-gray-700 leading-relaxed">
            What changed is the range. I design and build: the research, the interface, the React
            front end, the database and the launch — one person, end to end. AI is part of how I
            work rather than what I sell. It shortens the distance between deciding something and
            having a working screen to test it on, which is why the products listed on this site
            are live rather than prototypes.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default PersonalStory;
