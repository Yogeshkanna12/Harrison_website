import { BrandHeading } from '@/components/effects/BrandHeading';
import { PortraitFrame } from '@/components/portrait/PortraitFrame';
import { PlaceholderHint } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/site-config';

const reasons = [
  {
    title: 'Presence without overhead',
    body: 'A professional local representative instead of a full-time hire, a local office or repeated flights.',
  },
  {
    title: 'Relationships happen in person',
    body: 'Events, meetings and follow-ups in Singapore are attended by someone who is here — and who represents you within an agreed brief.',
  },
  {
    title: 'Decide with better information',
    body: 'Structured reports on who you met, what was discussed and what to do next help you judge the market before committing further.',
  },
];

export function About() {
  const { about } = siteConfig;
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-obsidian-900 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.10),transparent_65%)]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="order-2 flex justify-center lg:order-1 lg:justify-start" data-reveal>
          <div className="w-[82%] max-w-[26rem] sm:w-[60%] lg:w-full">
            <PortraitFrame variant="about" caption={{ title: 'During an International Conference', detail: 'Singapore' }} />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow flex items-center gap-3 text-gold-400" data-reveal>
            <span className="gold-rule" aria-hidden="true" />
            About Harrison
          </p>
          <BrandHeading
            id="about-title"
            text={siteConfig.name}
            src="/textures/gold-silk.webp"
            textScale={0.24}
            solidColor="#f1d58a"
            outlineColor="rgba(201,162,75,0.4)"
            fallbackGradient="linear-gradient(120deg,#c9a24b,#f1d58a 45%,#8a6a2c)"
            className="mt-3"
          />
          <p className="mt-2 font-display text-2xl italic text-ivory-200 sm:text-3xl" data-reveal>
            {about.role}
          </p>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-mist sm:text-lg" data-reveal>
            <p>
              Harrison works with international startups, SMEs and entrepreneurs who see opportunity in Singapore but
              aren’t ready to hire locally or open an office. He becomes your on-the-ground representative — attending
              the right events, meeting the right people and representing your business professionally.
            </p>
            <p>
              Every engagement is scoped with you in advance and ends with a clear, structured report, so you always
              know who was met, what was discussed and which opportunities are worth pursuing.
            </p>
            {about.background ? <p>{about.background}</p> : null}
          </div>

          {(about.languages || about.sectors) && (
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {about.languages && (
                <div>
                  <dt className="eyebrow text-gold-400">Languages</dt>
                  <dd className="mt-2 text-ivory-50">{about.languages.join(' · ')}</dd>
                </div>
              )}
              {about.sectors && (
                <div>
                  <dt className="eyebrow text-gold-400">Sector experience</dt>
                  <dd className="mt-2 text-ivory-50">{about.sectors.join(' · ')}</dd>
                </div>
              )}
            </dl>
          )}

          {!about.background && (
            <div className="mt-6">
              <PlaceholderHint field="about.background / languages / sectors">
                Harrison’s professional background, languages and sector experience have not been supplied, so nothing
                is invented here.
              </PlaceholderHint>
            </div>
          )}
        </div>
      </div>

      <div className="container-x relative mt-24">
        <h3 className="sr-only">Why international companies use local representation</h3>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-ivory-50/10 bg-ivory-50/10 md:grid-cols-3">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className="bg-obsidian-950 p-8"
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            >
              <span className="font-display text-sm italic text-gold-400">0{i + 1}</span>
              <h4 className="mt-3 font-display text-2xl font-semibold text-ivory-50">{r.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-mist">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
