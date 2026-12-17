import { BookingLink } from '@/components/booking/BookingLink';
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
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ivory-100 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.14),transparent_65%)]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Book a Consultation"
            title={
              <>
                Discuss your <span className="italic text-gold-700">requirements.</span>
              </>
            }
            intro="Tell us about your business and what you would like to achieve in Singapore. Pricing is enquiry-based and tailored to the scope of each engagement."
          />
          <ol className="mt-10 space-y-5" data-reveal>
            {nextSteps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-500/70 font-display text-sm font-semibold text-navy-900">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm leading-relaxed text-slate-ink">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal>
            <BookingLink />
            {siteConfig.publicEmail && (
              <a href={`mailto:${siteConfig.publicEmail}`} className="text-sm font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                {siteConfig.publicEmail}
              </a>
            )}
          </div>
        </div>
        <div data-reveal>
          <ContactForm fallbackEmail={siteConfig.publicEmail} />
        </div>
      </div>
    </section>
  );
}
