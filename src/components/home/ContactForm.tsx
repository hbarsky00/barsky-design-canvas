import React from "react";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

/**
 * The homepage contact section.
 *
 * This used to be its own 127-line form that submitted through
 * `supabase.functions.invoke('send-contact-email')`. That endpoint is gone —
 * ctqttomppgkjbjkckise.supabase.co does not resolve on 8.8.8.8 or 1.1.1.1, and
 * a POST to it fails to connect. It is the same dead Supabase project that
 * swallowed a month of enquiries before; the August 2026 migration to Netlify
 * Forms fixed /contact and never touched this copy, so the form on the page
 * most visitors actually land on has been posting into nothing ever since.
 *
 * There is now one contact form, not two that can drift apart: the /contact
 * one, which posts url-encoded to "/" with a form-name field and is the path
 * verified working end to end.
 *
 * 2026-12-04: the layout is now the same one too. The homepage used to render
 * that shared form bare — a serif SectionHeader over a 2xl column on a flat
 * background — while /contact rendered it inside a white card beside the
 * ContactInformation panel. Hiram asked for the /contact treatment here, so
 * this file composes exactly the block pages/Contact.tsx composes rather than a
 * second arrangement of the same parts.
 *
 * The side effect is worth more than the styling: the homepage now carries the
 * "Schedule a free consultation" button, the phone number, the email and the
 * profile links, none of which were reachable from this page without a click
 * through to /contact.
 */
/* No id on the <section> below. HomepageLayout already wraps this component in
   <section id="contact" tabIndex={-1} class="scroll-offset">, and that wrapper
   is the one the six getElementById("contact") call sites and the #contact
   anchors are meant to land on. Two elements sharing an id is invalid HTML, and
   here the inner one was shadowing the wrapper that carries the focus target.
   Scroll position is unchanged: the wrapper has no padding of its own and this
   section is its only child, so both elements start at the same Y.

   Heading levels: the three h2s below (section title, "Contact information",
   "Get in Touch") are siblings, not a skipped level. ContactInformation and
   ContactForm hardcode their own h2, and threading a level prop through both
   shared components to demote two headings on one page is more churn than the
   semantics buy. */
const HomeContactForm: React.FC = () => (
  <section className="min-h-screen flex flex-col justify-center py-8 md:py-12 bg-muted/30 relative">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
      <div className="text-center mb-8">
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Let's build something together
        </h2>
        <p className="mt-2 text-muted-foreground text-sm md:text-base">
          Project, collaboration, or just want to say hi — pick the channel that works for you.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-border/60 shadow-sm overflow-hidden">
        <div className="grid md:grid-cols-[1fr_1.2fr]">
          <div className="p-6 md:p-8 bg-gradient-to-br from-primary/5 via-white to-purple-50 border-b md:border-b-0 md:border-r border-border/60">
            <ContactInformation />
          </div>
          <div className="p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HomeContactForm;
