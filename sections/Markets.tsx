import { BrandHeading } from '@/components/effects/BrandHeading';
import { NetworkGlobe } from '@/components/effects/NetworkGlobe';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/site-config';

export function Markets() {
  const { primary, planned } = siteConfig.markets;
  return (
    <section id="markets" aria-labelledby="markets-title" className="relative overflow-hidden bg-navy-950 py-24 text-ivory-50 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_50%_at_75%_50%,rgba(166,163,184,0.16),transparent_70%)]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            id="markets-title"
            tone="dark"
            eyebrow="Markets We Serve"
            title="Based in Singapore. Looking ahead to the region."
          />

          <div className="mt-12 rounded-2xl border border-gold-500/35 bg-navy-900/60 p-7 sm:p-8" data-reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow text-gold-400">Primary market</p>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-300">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-400" />
                Available now
              </span>
            </div>
            <BrandHeading
              as="h3"
              text={primary.name}
              src="/textures/gold-silk.webp"
              textScale={0.165}
              solidColor="#e6d0a0"
              outlineColor="rgba(230,208,160,0.45)"
              fallbackGradient="linear-gradient(120deg,#c9a45c,#f4e9cf 45%,#b8a9d9)"
              className="mt-3"
            />
            <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
              All services are currently delivered in Singapore: events, meetings, introductions, partnership groundwork
              and market exploration for companies entering or growing in the market.
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {planned.map((m, i) => (
              <div
                key={m.name}
                className="rounded-2xl border border-dashed border-ivory-50/25 p-6"
                data-reveal
                style={{ ['--reveal-delay' as string]: `${(i + 1) * 90}ms` }}
              >
                <p className="eyebrow text-[0.65rem] text-mist">Planned expansion</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-ivory-50">{m.name}</h3>
                <p className="mt-2 text-sm text-mist">Not yet offered. Interested? Get in touch to register interest.</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-mist" data-reveal>
            For any assignment outside Singapore, travel, accommodation and related expenses are agreed in advance and
            covered by the client.
          </p>
        </div>

        <div data-reveal>
          <NetworkGlobe />
        </div>
      </div>
    </section>
  );
}
