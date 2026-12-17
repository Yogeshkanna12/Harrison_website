import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { services } from '@/lib/site-config';

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-navy-900 py-24 text-ivory-50 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_85%_0%,rgba(166,163,184,0.14),transparent_70%),radial-gradient(40%_35%_at_0%_100%,rgba(201,164,92,0.08),transparent_70%)]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            tone="dark"
            eyebrow="Our Services"
            title={
              <>
                Representation that opens <span className="italic text-gold-300">the right doors.</span>
              </>
            }
            intro="Flexible, scoped support for companies exploring or growing in Singapore. Choose a single assignment or ongoing local representation."
          />
          <div data-reveal>
            <ButtonLink href="#contact" variant="ghost-light" arrow>
              Discuss Your Requirements
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.id}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${(i % 4) * 70}ms` }}
              className="group relative flex flex-col rounded-2xl border border-ivory-50/10 bg-gradient-to-b from-navy-800/80 to-navy-900/60 p-7 transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-xl border border-gold-500/30 bg-navy-950/50 text-gold-300 transition-colors duration-500 group-hover:border-gold-400 group-hover:text-gold-300">
                  <ServiceIcon id={s.id} className="size-6" />
                </span>
                <span aria-hidden="true" className="font-display text-sm italic text-ivory-50/35">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-ivory-50">{s.title}</h3>
              <p className="mb-6 mt-3 text-sm leading-relaxed text-mist">{s.summary}</p>
              <p className="mt-auto border-t border-ivory-50/10 pt-5 text-sm leading-relaxed text-ivory-50/90">
                <span className="eyebrow mb-1.5 block text-[0.65rem] text-gold-400">Business value</span>
                {s.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
