import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  id?: string;
}) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`} data-reveal>
      <p className={`eyebrow flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} text-gold-400`}>
        <span className="gold-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] text-ivory-50`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg text-mist`}>{intro}</p>
      )}
    </div>
  );
}

/** Dashed hint shown in development only, for content that must be supplied by Harrison. */
export function PlaceholderHint({ field, children }: { field: string; children: ReactNode }) {
  if (process.env.NODE_ENV === 'production') return null;
  return (
    <div className="rounded-lg border border-dashed border-gold-500/70 bg-gold-300/5 p-4 text-sm text-gold-300">
      <strong className="font-semibold">Editable placeholder</strong> — {children}{' '}
      <code className="rounded bg-obsidian-800 px-1 py-0.5 text-xs">lib/site-config.ts → {field}</code>
    </div>
  );
}
