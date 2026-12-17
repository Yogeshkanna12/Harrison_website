import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'gold' | 'ghost-light';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-[var(--ease-premium)] disabled:cursor-not-allowed disabled:opacity-60 min-h-11';

const variants: Record<Variant, string> = {
  gold: 'bg-gold-500 text-obsidian-950 shadow-[0_10px_30px_-12px_rgba(201,162,75,0.55)] hover:bg-gold-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_rgba(241,213,138,0.6)]',
  'ghost-light': 'border border-ivory-50/30 text-ivory-50 hover:border-gold-400 hover:text-gold-300 backdrop-blur-sm',
};

export const buttonClass = (variant: Variant = 'gold', extra = '') => `${base} ${variants[variant]} ${extra}`.trim();

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ButtonLink({
  variant = 'gold',
  arrow = false,
  className = '',
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; arrow?: boolean; children: ReactNode }) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

export function Button({
  variant = 'gold',
  arrow = false,
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean; children: ReactNode }) {
  return (
    <button className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
