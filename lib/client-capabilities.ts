'use client';

import { useSyncExternalStore } from 'react';

/**
 * Hydration-safe media query hook: the server snapshot is always `false`,
 * so effects gated on it only mount after hydration in the browser.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    onChange => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** True on devices with a precise, hover-capable pointer (mouse / trackpad). */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

const noopSubscribe = () => () => {};

/** `true` once running in the browser (after hydration). */
export const useIsClient = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

type WebGLSupport = { webgl: boolean; webgl2: boolean; floatTargets: boolean };
let cachedSupport: WebGLSupport | null = null;

/**
 * Probes WebGL support once per page and caches the result.
 * Uses a throw-away canvas and releases the context immediately.
 */
export function getWebGLSupport(): WebGLSupport {
  if (cachedSupport) return cachedSupport;
  const result: WebGLSupport = { webgl: false, webgl2: false, floatTargets: false };
  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2');
    if (gl2) {
      result.webgl = true;
      result.webgl2 = true;
      result.floatTargets = !!gl2.getExtension('EXT_color_buffer_float');
      gl2.getExtension('WEBGL_lose_context')?.loseContext();
    } else {
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      result.webgl = !!gl;
      (gl as WebGLRenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    // Treated as unsupported.
  }
  cachedSupport = result;
  return result;
}

export const useWebGLSupport = (): WebGLSupport | null => {
  const isClient = useIsClient();
  return isClient ? getWebGLSupport() : null;
};
