'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CHALK } from '../lib/colors';

const SIZE = 200;      // CSS px
const PIXEL = 3;       // dot size and snap grid, for the dithered look
const COUNT = 1100;

type P = { x: number; y: number; z: number };

/** A lumpy sphere of points (golden-angle spiral, radius bent by a few sines, random holes for a dithered look). */
function buildBlob(): P[] {
  const out: P[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (2 * (i + 0.5)) / COUNT;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    const x = Math.cos(t) * r, z = Math.sin(t) * r;
    const bump = 1 + 0.14 * Math.sin(4 * x + 1) + 0.1 * Math.sin(5 * y + 2) + 0.09 * Math.sin(6 * z);
    const hash = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    if (hash > 0.55 + 0.4 * Math.sin(3 * x + 2 * y) ** 2) continue; // holes
    out.push({ x: x * bump, y: y * bump, z: z * bump });
  }
  return out;
}

/**
 * Easter egg: a particle sphere in the bottom-right corner. Invisible until hovered or focused,
 * and it only spins (and only runs a frame loop) while it is hovered or focused.
 */
export function HiddenOrb() {
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const pts = useRef<P[]>([]);
  const angle = useRef(0.6);
  const spinning = useRef(false);
  const over = useRef(false);
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  const render = () => {
    const c = canvas.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    const a = angle.current, ca = Math.cos(a), sa = Math.sin(a);
    const tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
    const R = SIZE * 0.36, mid = SIZE / 2;
    for (const p of pts.current) {
      const x1 = p.x * ca + p.z * sa;                 // spin around Y
      const z1 = -p.x * sa + p.z * ca;
      const y2 = p.y * ct - z1 * st;                  // fixed tilt around X
      const z2 = p.y * st + z1 * ct;
      const depth = (z2 + 1.3) / 2.6;                 // 0 far .. 1 near
      ctx.fillStyle = `rgba(${CHALK},${(0.15 + depth * 0.85).toFixed(2)})`;
      const px = Math.round((mid + x1 * R) / PIXEL) * PIXEL;
      const py = Math.round((mid + y2 * R) / PIXEL) * PIXEL;
      const s = depth > 0.55 ? PIXEL : PIXEL - 1;
      ctx.fillRect(px, py, s, s);
    }
  };

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = SIZE * dpr; c.height = SIZE * dpr;
    c.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts.current = buildBlob();
    render();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    over.current = true;
    if (reduced || spinning.current) return;
    spinning.current = true;
    let last = performance.now();
    const loop = (now: number) => {
      if (!spinning.current) return;
      angle.current += (now - last) * 0.0009;
      last = now;
      render();
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };
  // The sphere is only visible inside a soft circle around the pointer (a CSS mask driven by --mx/--my).
  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = box.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const stop = () => {
    // Let the fade-out finish before the loop stops.
    over.current = false;
    window.setTimeout(() => {
      if (over.current) return;
      spinning.current = false; cancelAnimationFrame(raf.current);
    }, 160);
  };

  return (
    <div
      ref={box} className="orb" tabIndex={0} role="img" aria-label="Hidden easter egg: a spinning particle sphere"
      onPointerEnter={(e) => { track(e); start(); }} onPointerMove={track} onPointerLeave={stop} onFocus={start} onBlur={stop}
    >
      <span className="orb__glow" aria-hidden="true" />
      <canvas ref={canvas} className="orb__canvas" width={SIZE} height={SIZE} aria-hidden="true" />
    </div>
  );
}
