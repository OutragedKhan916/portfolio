'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useCanvasSize, type Size } from '../hooks/useCanvas';
import { buildIcosahedronPoints, ICO_RADIUS } from '../lib/icosahedron';
import { CHALK } from '../lib/colors';

type Particle = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; s: number };

const POINTS = buildIcosahedronPoints(14);

/** A rotating icosahedron built from particles that assemble and shy away from the pointer. */
export function ParticleForm() {
  const reduced = useReducedMotion();
  const parts = useRef<Particle[]>(POINTS.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, s: 1 })));
  const state = useRef<{ ctx: CanvasRenderingContext2D; size: Size } | null>(null);
  const angle = useRef(0.6);
  const mouse = useRef({ x: -999, y: -999 });

  const project = ({ w, h }: Size) => {
    const R = (Math.min(w, h) * 0.34) / ICO_RADIUS;
    const a = angle.current;
    const cy = Math.cos(a), sy = Math.sin(a), cx = Math.cos(a * 0.6), sx = Math.sin(a * 0.6);
    POINTS.forEach(([x, y, z], i) => {
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const persp = 4.5 / (4.5 - z2 * 0.5);
      const p = parts.current[i];
      p.tx = w / 2 + x1 * R * persp;
      p.ty = h / 2 + y1 * R * persp;
      p.s = 0.9 + ((z2 + ICO_RADIUS) / (2 * ICO_RADIUS)) * 1.5; // nearer = larger
    });
  };

  const draw = (ctx: CanvasRenderingContext2D, size: Size, still: boolean) => {
    ctx.clearRect(0, 0, size.w, size.h);
    project(size);
    ctx.fillStyle = `rgb(${CHALK})`;
    const m = mouse.current;
    for (const p of parts.current) {
      if (still) { p.x = p.tx; p.y = p.ty; }
      else {
        p.vx += (p.tx - p.x) * 0.06;
        p.vy += (p.ty - p.y) * 0.06;
        const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) {
          const d = Math.sqrt(d2) || 1, f = (1 - d2 / 6400) * 3.2;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        }
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      ctx.globalAlpha = Math.min(1, 0.35 + p.s * 0.35);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const ref = useCanvasSize((ctx, size) => {
    const first = !state.current;
    state.current = { ctx, size };
    if (first && !reduced) {
      for (const p of parts.current) { p.x = Math.random() * size.w; p.y = Math.random() * size.h; }
    }
    if (reduced) draw(ctx, size, true);
  });

  useEffect(() => {
    const s = state.current;
    if (!s) return;
    if (reduced) { draw(s.ctx, s.size, true); return; }
    let raf = 0, last = performance.now();
    const loop = (t: number) => {
      const cur = state.current;
      if (cur) { draw(cur.ctx, cur.size, false); angle.current += Math.min(t - last, 50) * 0.00035; }
      last = t;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      className="l0__canvas"
      aria-hidden="true"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      }}
      onPointerLeave={() => { mouse.current = { x: -999, y: -999 }; }}
    />
  );
}
