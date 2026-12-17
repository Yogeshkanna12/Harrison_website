import { HeroGlowCursor } from '@/components/effects/HeroGlowCursor';
import { HeroPlasma } from '@/components/effects/HeroPlasma';
import { PortraitFrame } from '@/components/portrait/PortraitFrame';
import { ButtonLink } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

const highlights = [
  'Conferences & exhibitions',
  'B2B networking',
  'Client meetings',
  'Introductions & partnerships',
  'Market exploration',
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-obsidian-950 text-ivory-50"
    >
      <HeroPlasma />
      {/* Contrast scrim: keeps the headline crisp over the animated background. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.72)_42%,rgba(10,10,10,0.15)_80%),linear-gradient(180deg,rgba(10,10,10,0.55)_0%,transparent_22%,transparent_70%,rgba(10,10,10,0.9)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(10,10,10,0.7)_0%,rgba(10,10,10,0.78)_45%,rgba(10,10,10,0.95)_100%)]"
      />
      <HeroGlowCursor />

      <div className="container-x relative z-10 grid min-h-[100svh] items-center gap-14 pb-28 pt-[calc(var(--header-h)+3rem)] lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:pb-32">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-gold-400" data-reveal>
            <span className="gold-rule" aria-hidden="true" />
            Networking as a Service · Singapore
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.75rem,7vw,4.9rem)] font-semibold leading-[0.98] tracking-tight"
            data-reveal
            style={{ ['--reveal-delay' as string]: '80ms' }}
          >
            <span className="block">Your Business.</span>
            <span className="block italic text-gold-300">My Network.</span>
            <span className="block">New Opportunities.</span>
          </h1>

          <p
            className="mt-7 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
            data-reveal
            style={{ ['--reveal-delay' as string]: '160ms' }}
          >
            {siteConfig.subheadline}
          </p>

          <p
            className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-50/75"
            data-reveal
            style={{ ['--reveal-delay' as string]: '200ms' }}
          >
            For international startups, SMEs and entrepreneurs who want a professional presence in Singapore — without
            hiring a full-time local employee or opening an office.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            data-reveal
            style={{ ['--reveal-delay' as string]: '240ms' }}
          >
            <ButtonLink href="#contact" variant="gold" arrow>
              Book a Consultation
            </ButtonLink>
            <ButtonLink href="#services" variant="ghost-light">
              Explore Services
            </ButtonLink>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end" data-reveal style={{ ['--reveal-delay' as string]: '200ms' }}>
          <div className="w-[78%] max-w-[23.5rem] sm:w-[60%] lg:w-full">
            <PortraitFrame
              variant="hero"
              priority
              trackSelector="#home"
              caption={{ title: 'Harrison', detail: 'Based in Singapore' }}
            />
          </div>
        </div>
      </div>

      {/* Concise services introduction */}
      <div className="relative z-10 border-t border-ivory-50/10 bg-obsidian-950/40 backdrop-blur-sm">
        <div className="container-x flex flex-col gap-3 py-5 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p className="eyebrow text-ivory-50/70">What I do</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {highlights.map(h => (
              <li key={h} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-gold-500" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
