import { BookingLink } from '@/components/booking/BookingLink';
import { ConsultationNote, ConsultationOptions } from '@/components/consultation/ConsultationOptions';
import { ContactForm } from '@/components/contact/ContactForm';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/site-config';

const nextSteps = [
  'Share your goals and the kind of representation you need.',
  'Harrison reviews your enquiry and replies by email.',
  'An introductory call to discuss scope, timing and an enquiry-based quote.',
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-obsidian-900 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.10),transparent_65%)]" />
      <div className="container-x relative">
        <SectionHeading
          id="contact-title"
          eyebrow="Book a Consultation"
          title={
            <>
              Discuss your <span className="italic text-gold-300">requirements.</span>
            </>
          }
          intro="Call or email Harrison directly to request a consultation. Pricing is enquiry-based and tailored to the scope of each engagement."
        />

        <div className="mt-12" data-reveal>
          <ConsultationOptions headingLevel="h3" />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <ConsultationNote className="max-w-xl" />
            <BookingLink />
          </div>
        </div>

        <div className="mt-20 grid gap-14 border-t border-ivory-50/10 pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div data-reveal>
            <h3 className="font-display text-3xl font-semibold text-ivory-50">Or send a written enquiry</h3>
            <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
              Useful if you would like to share your goals in detail first.
            </p>
            <ol className="mt-8 space-y-5">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-500/70 font-display text-sm font-semibold text-ivory-50">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-mist">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal>
            <ContactForm fallbackEmail={siteConfig.publicEmail} />
          </div>
        </div>
      </div>
    </section>
  );
}
