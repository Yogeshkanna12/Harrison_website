import { navItems, siteConfig } from '@/lib/site-config';

export function SiteFooter() {
  return (
    <footer className="relative bg-obsidian-950 text-mist">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-ivory-50">{siteConfig.name}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gold-400">{siteConfig.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Local representation and professional networking for international businesses exploring Singapore.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow text-ivory-50/80">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
            {navItems.map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-gold-300">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-ivory-50/80">Markets</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <span className="text-ivory-50">{siteConfig.markets.primary.name}</span> — primary market
            </li>
            {siteConfig.markets.planned.map(m => (
              <li key={m.name}>
                {m.name} — planned expansion
              </li>
            ))}
          </ul>
          {(siteConfig.publicEmail || siteConfig.linkedinUrl) && (
            <ul className="mt-6 space-y-2 text-sm">
              {siteConfig.publicEmail && (
                <li>
                  <a className="hover:text-gold-300" href={`mailto:${siteConfig.publicEmail}`}>
                    {siteConfig.publicEmail}
                  </a>
                </li>
              )}
              {siteConfig.linkedinUrl && (
                <li>
                  <a className="hover:text-gold-300" href={siteConfig.linkedinUrl} rel="noopener noreferrer" target="_blank">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-ivory-50/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-mist/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <p>Representation and introductions create opportunities; business outcomes are not guaranteed.</p>
        </div>
      </div>
    </footer>
  );
}
