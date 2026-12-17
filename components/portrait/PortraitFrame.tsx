'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { siteConfig } from '@/lib/site-config';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/client-capabilities';
import styles from './PortraitFrame.module.css';

type Variant = 'hero' | 'about';

/**
 * Executive 3D portrait presentation (CSS 3D transforms only — no WebGL, no 3D human model).
 * Harrison's photograph is displayed exactly as supplied: no filters, no reshaping.
 *
 * Desktop (fine pointer): gentle perspective tilt + layered parallax driven by the pointer,
 * eased with a critically-damped spring in a single rAF loop that writes CSS variables
 * (no React re-renders). The loop sleeps when settled.
 * Touch devices / reduced motion: a static, slightly-angled layered frame.
 */
export function PortraitFrame({
  variant = 'hero',
  caption,
  priority = false,
  trackSelector,
}: {
  variant?: Variant;
  caption: { title: string; detail: string };
  priority?: boolean;
  /** CSS selector of a larger area that drives the tilt (defaults to the frame itself). */
  trackSelector?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const interactive = fine && !reduce;
  const { portrait } = siteConfig;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !interactive) return;
    const area: HTMLElement | null = (trackSelector && document.querySelector<HTMLElement>(trackSelector)) || stage;
    const MAX_X = variant === 'hero' ? 7 : 6; // degrees
    const MAX_Y = variant === 'hero' ? 9 : 8;
    const goal = { x: 0, y: 0, mx: 50, my: 30 };
    const cur = { x: 0, y: 0, mx: 50, my: 30 };
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const k = 1 - Math.exp(-dt * 6); // smooth, natural easing
      cur.x += (goal.x - cur.x) * k;
      cur.y += (goal.y - cur.y) * k;
      cur.mx += (goal.mx - cur.mx) * k;
      cur.my += (goal.my - cur.my) * k;
      stage.style.setProperty('--rx', `${cur.x.toFixed(3)}deg`);
      stage.style.setProperty('--ry', `${cur.y.toFixed(3)}deg`);
      stage.style.setProperty('--mx', `${cur.mx.toFixed(2)}%`);
      stage.style.setProperty('--my', `${cur.my.toFixed(2)}%`);
      const settled =
        Math.abs(goal.x - cur.x) < 0.01 && Math.abs(goal.y - cur.y) < 0.01 && Math.abs(goal.mx - cur.mx) < 0.05;
      raf = settled ? 0 : requestAnimationFrame(tick);
      if (settled) last = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const r = area.getBoundingClientRect();
      const nx = Math.min(1, Math.max(-1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.min(1, Math.max(-1, ((e.clientY - r.top) / r.height) * 2 - 1));
      goal.x = -ny * MAX_X;
      goal.y = nx * MAX_Y;
      goal.mx = 50 + nx * 35;
      goal.my = 30 + ny * 30;
      wake();
    };
    const onLeave = () => {
      goal.x = 0;
      goal.y = 0;
      goal.mx = 50;
      goal.my = 30;
      wake();
    };
    area.addEventListener('pointermove', onMove, { passive: true });
    area.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      stage.style.removeProperty('--rx');
      stage.style.removeProperty('--ry');
    };
  }, [interactive, trackSelector, variant]);

  return (
    <figure className={`${styles.root} ${styles[variant]}`} data-interactive={interactive || undefined}>
      <div ref={stageRef} className={styles.stage}>
        <div aria-hidden="true" className={`${styles.layer} ${styles.glow}`} />
        <div aria-hidden="true" className={`${styles.layer} ${styles.backPlate}`} />
        <div aria-hidden="true" className={`${styles.layer} ${styles.goldFrame}`} />
        <div className={`${styles.layer} ${styles.photo}`}>
          {portrait.src ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority={priority}
              sizes={variant === 'hero' ? '(min-width: 1024px) 26rem, 80vw' : '(min-width: 1024px) 28rem, 90vw'}
              className={styles.img}
            />
          ) : (
            <div className={styles.monogram} role="img" aria-label="Portrait placeholder — Harrison's photograph will appear here">
              <span aria-hidden="true">H</span>
              {process.env.NODE_ENV !== 'production' && (
                <small>Placeholder · add photo in lib/site-config.ts → portrait.src</small>
              )}
            </div>
          )}
          <div aria-hidden="true" className={styles.sheen} />
        </div>
        <div aria-hidden="true" className={`${styles.layer} ${styles.corners}`} />
        <figcaption className={`${styles.layer} ${styles.caption}`}>
          <span className={styles.captionTitle}>{caption.title}</span>
          <span className={styles.captionDetail}>{caption.detail}</span>
        </figcaption>
      </div>
    </figure>
  );
}
