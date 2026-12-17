'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { navItems, siteConfig } from '@/lib/site-config';
import { buttonClass } from '@/components/ui/Button';

type SectionId = (typeof navItems)[number]['id'];

export function SiteHeader() {
  const [active, setActive] = useState<SectionId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Solid header once the hero has scrolled a little.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: the section crossing the upper-middle of the viewport is "active".
  useEffect(() => {
    const sections = navItems
      .map(item => document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      entries => {
        const hit = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id as SectionId);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: Escape to close, focus trap, scroll lock.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = () => Array.from(menu?.querySelectorAll<HTMLElement>('a[href], button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const items = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    const mql = window.matchMedia('(min-width: 64rem)');
    const onWide = () => mql.matches && setOpen(false);
    mql.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      mql.removeEventListener('change', onWide);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid
          ? 'bg-obsidian-950/85 shadow-[0_1px_0_rgba(201,162,75,0.18)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <a href="#home" className="group flex items-center gap-3 text-ivory-50" aria-label={`${siteConfig.name} — back to top`}>
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full border border-gold-500/60 font-display text-lg font-semibold text-gold-300 transition-colors group-hover:border-gold-300"
          >
            H
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-wide">{siteConfig.name}</span>
            <span className="hidden text-[0.65rem] uppercase tracking-[0.24em] text-mist sm:block">Singapore Representation</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.slice(1, -1).map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 after:absolute after:inset-x-4 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold-400 after:transition-transform after:duration-500 ${
                  active === item.id
                    ? 'text-ivory-50 after:scale-x-100'
                    : 'text-mist hover:text-ivory-50 after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Wrapper controls visibility: buttonClass() sets inline-flex, which would override `hidden`. */}
          <div className="hidden md:block">
            <a href="#contact" data-consultation-trigger="" className={buttonClass('gold', 'whitespace-nowrap px-5 py-2.5')}>
              Book a Consultation
            </a>
          </div>
          <button
            ref={toggleRef}
            data-consultation-focus-fallback=""
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ivory-50/20 text-ivory-50 transition-colors hover:border-gold-400 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path
                d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-gold-500/15 bg-obsidian-950/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="container-x flex flex-col gap-1 py-8">
          {navItems.map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => close(false)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`flex items-center justify-between border-b border-ivory-50/10 py-4 font-display text-3xl transition-colors ${
                  active === item.id ? 'text-gold-300' : 'text-ivory-50 hover:text-gold-300'
                }`}
              >
                {item.label}
                <span aria-hidden="true" className="text-base text-gold-500">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x pb-10">
          <a href="#contact" data-consultation-trigger="" onClick={() => close(false)} className={buttonClass('gold', 'w-full')}>
            Book a Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
