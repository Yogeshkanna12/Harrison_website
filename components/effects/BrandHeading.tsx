'use client';

import type { CSSProperties, ElementType } from 'react';
import MaskedHeading from '@/components/reactbits/MaskedHeading/MaskedHeading';
import { useIsClient } from '@/lib/client-capabilities';

/**
 * Media-filled display heading built on React Bits MaskedHeading (GSAP).
 *
 * - Semantic: renders a real <h2>/<h3> whose text is in the DOM (crawlable, read by screen readers).
 * - No layout shift: MaskedHeading sizes its font as `containerWidth × textScale` after mount; the
 *   same size is applied before hydration with container-query units (cqi), so nothing jumps.
 * - Before hydration (or without JS) the text renders as a solid colour, never invisible.
 * - If the fill media fails to load, a CSS brand gradient fills the glyphs instead (globals.css).
 * - Reduced motion: MaskedHeading skips the reveal and drift; video (if used) is paused.
 */
export function BrandHeading({
  text,
  as = 'h2',
  src,
  textScale = 0.2,
  solidColor,
  outlineColor,
  fallbackGradient,
  align = 'left',
  className = '',
  id,
}: {
  text: string;
  as?: ElementType;
  src: string;
  textScale?: number;
  solidColor: string;
  outlineColor: string;
  fallbackGradient: string;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}) {
  const ready = useIsClient();
  const fontSize = `clamp(20px, ${(textScale * 100).toFixed(2)}cqi, 200px)`;

  return (
    <div className={`w-full [container-type:inline-size] ${className}`}>
      <MaskedHeading
        id={id}
        text={text}
        tag={as}
        mediaType="image"
        src={src}
        fillScale={1.2}
        parallax={14}
        drift={10}
        hoverZoom={0.04}
        outline
        outlineColor={outlineColor}
        outlineWidth={0.6}
        reveal="rise"
        duration={1.2}
        stagger={0.08}
        trigger="view"
        align={align}
        weight={700}
        tracking={-0.02}
        lineHeight={1}
        textScale={textScale}
        className={`brand-heading font-display ${ready ? 'is-ready' : ''}`}
        style={
          {
            fontSize,
            color: solidColor,
            '--mh-fallback': fallbackGradient,
          } as CSSProperties
        }
      />
    </div>
  );
}
