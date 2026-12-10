'use client';

import { useEffect, useRef } from 'react';

export type Size = { w: number; h: number };

/**
 * Keeps a  canvas sized to its CSS box at the device pixel ratio (max 2)
 * and reports size changes. Returns the canvas ref.
 */
export function useCanvasSize(onResize: (ctx: CanvasRenderingContext2D, size: Size) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cb = useRef(onResize);
  cb.current = onResize;

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cb.current(ctx, { w, h });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    return () => ro.disconnect();
  }, []);

  return ref;
}
