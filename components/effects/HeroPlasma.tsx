'use client';

import dynamic from 'next/dynamic';
import { useMediaQuery, useWebGLSupport } from '@/lib/client-capabilities';

// Browser-only WebGL2 component: never rendered on the server, split into its own chunk.
const Plasma = dynamic(() => import('@/components/reactbits/Plasma/Plasma'), { ssr: false });

/**
 * Hero light layer. Over the Merlion video (`overlay`) it is screen-blended, so only its warm
 * gold light shows on the footage. Standalone, a static CSS gradient is painted underneath, so:
 *  - no WebGL2 / context failure → the gradient is the fallback;
 *  - reduced motion → Plasma itself freezes its clock (static frame, no intro);
 *  - small / touch screens → lower internal resolution and DPR 1 for battery & thermals.
 */
export function HeroPlasma({ overlay = false }: { overlay?: boolean }) {
  const support = useWebGLSupport();
  const compact = useMediaQuery('(max-width: 767px), (pointer: coarse)');

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${overlay ? 'opacity-55 mix-blend-screen' : ''}`}
    >
      {!overlay && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 78% 40%, rgba(201,162,75,0.28), transparent 70%), radial-gradient(45% 45% at 60% 85%, rgba(201,162,75,0.16), transparent 70%), linear-gradient(180deg, #0a0a0a 0%, #161412 100%)',
          }}
        />
      )}
      {support?.webgl2 && (
        <Plasma
          className="absolute! inset-0"
          color="#b8975a"
          speed={0.7}
          direction="forward"
          scale={1}
          twist={1}
          wave={1}
          softness={0.65}
          shine={0.8}
          brightness={0.85}
          quality={compact ? 0.45 : 0.75}
          dpr={compact ? 1 : undefined}
          mouseInteractive={!compact}
          intro
        />
      )}
    </div>
  );
}
