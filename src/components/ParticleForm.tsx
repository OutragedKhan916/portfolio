'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useCanvasSize, type Size } from '../hooks/useCanvas';
import { buildIcosahedronPoints, ICO_RADIUS, type Vec3 } from '../lib/icosahedron';
import { CHALK } from '../lib/colors';

type Particle = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; s: number };

const ICO = buildIcosahedronPoints(22);
const N = ICO.length;
const R0 = ICO_RADIUS;
const range = (f: (i: number) => Vec3): Vec3[] => Array.from({ length: N }, (_, i) => f(i));

/** Shapes the particles morph between. Every shape has N points, so particle i just flies to its next slot. */
const SHAPES: Vec3[][] = [
  ICO,
  // Wireframe cube
  range((i) => {
    const e = i % 12, axis = Math.floor(e / 4), s1 = (e % 4) & 1 ? 1 : -1, s2 = (e % 4) >> 1 ? 1 : -1;
    const t = (Math.floor(i / 12) / Math.floor(N / 12)) * 2 - 1, c = R0 / Math.sqrt(3);
    const v: Vec3 = [0, 0, 0];
    v[axis] = t * c; v[(axis + 1) % 3] = s1 * c; v[(axis + 2) % 3] = s2 * c;
    return v;
  }),
  // Torus wound as a long coil
  range((i) => {
    const u = (i / N) * Math.PI * 2 * 14, v = (i / N) * Math.PI * 2, big = R0 * 0.68, small = R0 * 0.3;
    return [(big + small * Math.cos(u)) * Math.cos(v), small * Math.sin(u) * 1.2, (big + small * Math.cos(u)) * Math.sin(v)];
  }),
  // Double helix
  range((i) => {
    const t = (i >> 1) / (N / 2), a = t * Math.PI * 6, k = i & 1 ? Math.PI : 0;
    return [Math.cos(a + k) * R0 * 0.55, (t * 2 - 1) * R0 * 0.95, Math.sin(a + k) * R0 * 0.55];
  }),
  // Shell of latitude rings
  range((i) => {
    const y = 1 - ((i + 0.5) / N) * 2, ring = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * ring * R0, y * R0, Math.sin(a) * ring * R0];
  }),
];
const MORPH_MS = 3200;

/** A rotating icosahedron built from particles that assemble and shy away from the pointer. */
export function ParticleForm() {
  const reduced = useReducedMotion();
  const parts = useRef<Particle[]>(ICO.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, s: 1 })));
  const state = useRef<{ ctx: CanvasRenderingContext2D; size: Size } | null>(null);
  const angle = useRef(0.6);
  const shape = useRef(0);

  const project = ({ w, h }: Size) => {
    const R = (Math.min(w, h) * 0.3) / ICO_RADIUS;
    const a = angle.current;
    const cy = Math.cos(a), sy = Math.sin(a), cx = Math.cos(a * 0.6), sx = Math.sin(a * 0.6);
    SHAPES[shape.current].forEach(([x, y, z], i) => {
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
    for (const p of parts.current) {
      if (still) { p.x = p.tx; p.y = p.ty; }
      else {
        p.vx += (p.tx - p.x) * 0.06;
        p.vy += (p.ty - p.y) * 0.06;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      ctx.globalAlpha = Math.min(1, 0.35 + p.s * 0.35);
      const q = p.s > 1.8 ? 4 : 3; // square pixels snapped to a 4px grid
      ctx.fillRect(Math.round(p.x / 4) * 4, Math.round(p.y / 4) * 4, q, q);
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
    const swap = window.setInterval(() => { shape.current = (shape.current + 1) % SHAPES.length; }, MORPH_MS);
    const loop = (t: number) => {
      const cur = state.current;
      if (cur) { draw(cur.ctx, cur.size, false); angle.current += Math.min(t - last, 50) * 0.00035; }
      last = t;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.clearInterval(swap); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      className="l0__canvas"
      aria-hidden="true"
    />
  );
}
