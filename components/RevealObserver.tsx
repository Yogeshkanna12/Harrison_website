'use client';

import { useLayoutEffect } from 'react';

/**
 * Progressive "reveal on scroll" for elements marked with `data-reveal`.
 * Content is fully visible without JavaScript; the `js` class is only added
 * after elements already in view have been marked visible (no flash).
 */
export function RevealObserver() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const viewH = window.innerHeight;
    for (const el of elements) {
      const r = el.getBoundingClientRect();
      if (r.top < viewH && r.bottom > 0) el.classList.add('is-visible');
    }
    root.classList.add('js');

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    elements.filter(el => !el.classList.contains('is-visible')).forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
