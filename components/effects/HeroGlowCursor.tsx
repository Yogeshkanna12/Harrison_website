'use client';

import dynamic from 'next/dynamic';
import { useFinePointer, usePrefersReducedMotion, useWebGLSupport } from '@/lib/client-capabilities';

const GlowCursor = dynamic(() => import('@/components/reactbits/GlowCursor/GlowCursor'), { ssr: false });

/**
 * Subtle cursor light for dark sections only. Mounted only when it can add value:
 *  - a precise hover-capable pointer (disabled entirely on touch devices),
 *  - no reduced-motion preference,
 *  - WebGL2 + EXT_color_buffer_float (the fluid simulation's render targets).
 * Otherwise nothing renders — the effect is decorative, so no fallback is needed.
 * The overlay is pointer-events: none; the component listens on window.
 */
export function HeroGlowCursor() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const support = useWebGLSupport();
  if (!fine || reduce || !support?.webgl2 || !support.floatTargets) return null;

  return (
    <GlowCursor
      aria-hidden="true"
      className="pointer-events-none! absolute! inset-0"
      color="#C9A24B"
      secondaryColor="#F1D58A"
      intensity={0.85}
      trailWidth={2}
      linger={0.9}
      glow={0.8}
      hotspot={0.5}
      quality="medium"
      clickBurst
      theme="dark"
      maxDevicePixelRatio={1.5}
    />
  );
}
