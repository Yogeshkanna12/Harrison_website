'use client';

import dynamic from 'next/dynamic';
import { getImageProps } from 'next/image';
import { useCallback, useState, useSyncExternalStore } from 'react';
import { useMediaQuery, usePrefersReducedMotion, useWebGLSupport } from '@/lib/client-capabilities';

// Browser-only WebGL component (ogl): never rendered on the server, split into its own chunk.
const RippleDistortion = dynamic(() => import('@/components/reactbits/RippleDistortion/RippleDistortion'), {
  ssr: false,
});

/**
 * Singapore hero backdrop: the Merlion at Marina Bay, colour-graded to the Obsidian + Warm Gold
 * palette (see README → "Hero video"). Two crops: 16:9 for landscape screens, and a 9:16 crop
 * centred on the Merlion for portrait screens.
 */
const MEDIA = {
  landscape: { video: '/videos/merlion-hero-1280.mp4', poster: '/images/merlion-hero-poster.webp', width: 1280, height: 720 },
  portrait: { video: '/videos/merlion-hero-portrait.mp4', poster: '/images/merlion-hero-poster-portrait.webp', width: 406, height: 720 },
};
const PORTRAIT_QUERY = '(max-aspect-ratio: 1/1)';

const subscribeNone = () => () => {};
/** Respect the browser's data-saver hint: show the still poster instead of streaming video. */
function useSaveData() {
  return useSyncExternalStore(
    subscribeNone,
    () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData),
    () => false
  );
}

/**
 * Layers, bottom to top:
 *  1. Poster image (server-rendered, art-directed): instant first paint, and the whole fallback
 *     for reduced motion and data-saver.
 *  2. WebGL: RippleDistortion plays the video as its texture, and the pointer ripples it like water.
 *     It fades in only once the first frame is on the GPU.
 *  3. No WebGL: a plain muted, looping <video>.
 * Playback pauses off-screen (inside RippleDistortion) and never runs with reduced motion.
 */
export function HeroVideo() {
  const support = useWebGLSupport();
  const reduce = usePrefersReducedMotion();
  const saveData = useSaveData();
  const portrait = useMediaQuery(PORTRAIT_QUERY);
  const media = portrait ? MEDIA.portrait : MEDIA.landscape;
  // Tracks which video is ready, so switching crops (rotation) fades the new canvas in again.
  const [readyFor, setReadyFor] = useState<string | null>(null);
  const ready = readyFor === media.video;
  const onReady = useCallback(() => setReadyFor(media.video), [media.video]);
  const animate = support !== null && !reduce && !saveData;

  const common = { alt: '', sizes: '100vw', priority: true, quality: 75 };
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({ ...common, src: MEDIA.portrait.poster, width: MEDIA.portrait.width, height: MEDIA.portrait.height });
  const { props: landscapeImg } = getImageProps({
    ...common,
    src: MEDIA.landscape.poster,
    width: MEDIA.landscape.width,
    height: MEDIA.landscape.height,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-obsidian-950">
      <picture>
        <source media={PORTRAIT_QUERY} srcSet={portraitSrcSet} />
        {/* Art-directed <picture>: props come from next/image's getImageProps. */}
        <img {...landscapeImg} alt="" className="absolute inset-0 size-full object-cover" />
      </picture>

      {animate && support?.webgl && (
        <RippleDistortion
          key={media.video}
          src={media.poster}
          videoSrc={media.video}
          onReady={onReady}
          className="absolute! inset-0 transition-opacity duration-700"
          style={{ opacity: ready ? 1 : 0, background: 'transparent' }}
          brushSize={170}
          strength={0.09}
          swirl={1}
          rings={4}
          spread={4}
          fade={2.4}
          spacing={18}
          dispersion={0}
          glint={0.35}
          tint="#C9A24B"
          tintAmount={0.18}
          highlightColor="#F1D58A"
          grayscale={false}
          trigger="both"
          quality="low"
        />
      )}

      {animate && support?.webgl === false && (
        <video
          key={media.video}
          className="absolute inset-0 size-full object-cover"
          src={media.video}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
}
