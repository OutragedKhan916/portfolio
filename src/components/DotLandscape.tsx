'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useCanvasSize, type Size } from '../hooks/useCanvas';
import { CHALK } from '../lib/colors';

function terrain(x: number, z: number, t: number) {
  return (
    Math.sin(x * 0.012 + t * 0.5) * 0.5 +
    Math.sin(z * 0.9 + x * 0.006 - t * 0.35) * 0.35 +
    Math.sin(x * 0.027 - z * 0.5 + t * 0.2) * 0.15
  );
}

function draw(ctx: CanvasRenderingContext2D, { w, h }: Size, t: number) {
  ctx.clearRect(0, 0, w, h);
  const rows = 22;
  const gap = w < 600 ? 22 : 28;
  const horizon = h * 0.12;
  for (let r = 0; r < rows; r++) {
    const p = r / (rows - 1); // 0 far → 1 near
    const depth = Math.pow(p, 1.7);
    const y0 = horizon + depth * (h - horizon - 12);
    const spacing = gap * (0.35 + depth * 1.4);
    const amp = 6 + depth * 34;
    const size = 0.6 + depth * 1.5;
    ctx.fillStyle = `rgba(${CHALK},${(0.12 + depth * 0.7).toFixed(3)})`;
    const offset = (r % 2) * spacing * 0.5;
    for (let x = -spacing + offset; x < w + spacing; x += spacing) {
      const q = Math.max(2, Math.round(size * 2)); // square pixels on a 2px grid
      ctx.fillRect(Math.round(x / 2) * 2, Math.round((y0 - terrain(x, r, t) * amp) / 2) * 2, q, q);
    }
  }
}

/** Decorative dotted terrain. Static when the user prefers reduced motion. */
export function DotLandscape() {
  const reduced = useReducedMotion();
  const state = useRef<{ ctx: CanvasRenderingContext2D; size: Size } | null>(null);

  const ref = useCanvasSize((ctx, size) => {
    state.current = { ctx, size };
    if (reduced) draw(ctx, size, 4);
  });

  useEffect(() => {
    const s = state.current;
    if (!s) return;
    if (reduced) { draw(s.ctx, s.size, 4); return; }
    let raf = 0;
    const loop = (ms: number) => {
      const cur = state.current;
      if (cur) draw(cur.ctx, cur.size, ms / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return <canvas ref={ref} className="landscape" aria-hidden="true" />;
}
