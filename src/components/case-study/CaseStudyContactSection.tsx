import React from "react";
import { motion } from "framer-motion";
import ContactForm from "@/components/contact/ContactForm";

const CaseStudyContactSection: React.FC = () => {
  return (
    <motion.section
      /* id removed 2026-11-17: StructuredCaseStudyLayout already wraps this in
         <section id="contact-section">, so both elements carried the same id. Duplicate
         ids are invalid HTML, and getElementById silently resolved to the
         outer one anyway. The outer section is the anchor target. */
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      /* One card, padded like the form on /contact. It held a second bordered
         card that tilted with the scroll. The second frame took 19px off every field on a phone, and
         the transform blurred the form's text. */
      className="bg-white border border-border/60 rounded-2xl shadow-sm p-6 md:p-8 mt-8 scroll-mt-16"
    >
      <ContactForm />
    </motion.section>
  );
};

export default CaseStudyContactSection;
