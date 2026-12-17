'use client';

import { useCallback, useEffect, useRef } from 'react';
import { ConsultationNote, ConsultationOptions } from '@/components/consultation/ConsultationOptions';

/** Add this attribute to any "Book a Consultation" link (keep href="#contact" as the no-JS fallback). */
export const CONSULTATION_TRIGGER = 'data-consultation-trigger';

/**
 * "Book a Consultation" chooser. A native modal <dialog> (focus trap, Escape, inert background and
 * screen-reader semantics come from the platform), opened by event delegation from any element
 * carrying CONSULTATION_TRIGGER. Without JavaScript those links simply jump to #contact, which
 * shows the same two options.
 */
export function ConsultationDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const skipRestore = useRef(false);

  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const trigger = (e.target as Element | null)?.closest<HTMLElement>(`[${CONSULTATION_TRIGGER}]`);
      if (!trigger) return;
      e.preventDefault();
      opener.current = trigger;
      if (!dialog.open) {
        dialog.showModal();
        document.documentElement.style.overflow = 'hidden';
      }
    };

    const onClose = () => {
      document.documentElement.style.overflow = '';
      if (skipRestore.current) {
        // Leaving for the enquiry form: let the #contact jump happen instead of refocusing the opener.
        skipRestore.current = false;
        return;
      }
      // Return focus to the opener; if it has since been hidden (e.g. the closed mobile menu),
      // fall back to the menu toggle so keyboard users are not dropped at the top of the page.
      const target = opener.current;
      const visible = target && target.getClientRects().length > 0;
      (visible ? target : document.querySelector<HTMLElement>('[data-consultation-focus-fallback]'))?.focus();
    };

    // Click on the backdrop (outside the panel) closes.
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };

    document.addEventListener('click', onClick);
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onBackdrop);
    return () => {
      document.removeEventListener('click', onClick);
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onBackdrop);
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="consultation-title"
      aria-describedby="consultation-desc"
      className="consultation-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-gold-500/30 bg-obsidian-900 p-0 text-ivory-50 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
    >
      <div className="relative p-6 sm:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-ivory-50/15 text-mist transition-colors hover:border-gold-400 hover:text-gold-300"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <p className="eyebrow flex items-center gap-3 text-gold-400">
          <span className="gold-rule" aria-hidden="true" />
          Book a Consultation
        </p>
        <h2 id="consultation-title" className="mt-4 pr-12 font-display text-3xl font-semibold leading-tight sm:text-4xl">
          How would you like to reach <span className="italic text-gold-300">Harrison?</span>
        </h2>
        <p id="consultation-desc" className="mt-3 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
          Choose a phone call or an email. Either way, you talk to Harrison directly about your business and what you
          need in Singapore.
        </p>

        <div className="mt-8">
          <ConsultationOptions headingLevel="h3" />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-ivory-50/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ConsultationNote className="sm:max-w-md" />
          <a
            href="#contact"
            onClick={() => {
              skipRestore.current = true;
              close();
            }}
            className="text-sm font-semibold text-ivory-50 underline decoration-gold-500 underline-offset-4 transition-colors hover:text-gold-300"
          >
            Prefer a written enquiry form?
          </a>
        </div>
      </div>
    </dialog>
  );
}
