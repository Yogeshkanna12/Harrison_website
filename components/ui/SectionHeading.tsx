import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  id?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`} data-reveal>
      <p className={`eyebrow flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${dark ? 'text-gold-400' : 'text-gold-700'}`}>
        <span className="gold-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] ${dark ? 'text-ivory-50' : 'text-navy-900'}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? 'text-mist' : 'text-slate-ink'}`}>{intro}</p>
      )}
    </div>
  );
}

/** Dashed hint shown in development only, for content that must be supplied by Harrison. */
export function PlaceholderHint({ field, children }: { field: string; children: ReactNode }) {
  if (process.env.NODE_ENV === 'production') return null;
  return (
    <div className="rounded-lg border border-dashed border-gold-500/70 bg-gold-300/10 p-4 text-sm text-gold-700">
      <strong className="font-semibold">Editable placeholder</strong> — {children}{' '}
      <code className="rounded bg-ivory-200 px-1 py-0.5 text-xs">lib/site-config.ts → {field}</code>
    </div>
  );
}
