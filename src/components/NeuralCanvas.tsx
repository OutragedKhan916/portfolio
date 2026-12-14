'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useCanvasSize, type Size } from '../hooks/useCanvas';
import { GREEN } from '../lib/colors';

type Node = { x: number; y: number; vx: number; vy: number; r: number; dx: number; dy: number; ax: number; ay: number };
const LINK = 150;
const GLOW = 240;
const GRAVITY = 0.05; // strength of the cursor's pull (1 = full black hole)
const WELL = 420; // reach of the cursor's gravity in px // radius of the cursor glow in px

/** `glow` is the cursor-glow strength from 0 (off) to 1 (full). Faint drifting constellation behind the whole app. Static when the user prefers reduced motion. */
export function NeuralCanvas({ glow = 0 }: { glow?: number }) {
  const reduced = useReducedMotion();
  const nodes = useRef<Node[]>([]);
  const state = useRef<{ ctx: CanvasRenderingContext2D; size: Size } | null>(null);
  // Cursor glow: `want` is where the pointer is, `cur` eases toward it, `k` fades the effect in and out.
  const ptr = useRef({ x: -999, y: -999, cx: -999, cy: -999, k: 0, inside: false, ox: 0, oy: 0, boost: 0 });
  const glowOn = useRef(glow);
  glowOn.current = glow;

  const draw = (ctx: CanvasRenderingContext2D, { w, h }: Size, move: boolean) => {
    ctx.clearRect(0, 0, w, h);
    const ns = nodes.current;
    const P = ptr.current;
    const target = move && P.inside ? glowOn.current : 0;
    P.k += (target - P.k) * 0.12;
    if (P.k < 0.01) P.k = 0;
    P.cx += (P.x - P.cx) * 0.2; P.cy += (P.y - P.cy) * 0.2;
    const k = P.k;
    // Brightness (0..1) of a point from its distance to the cursor.
    const lit = (x: number, y: number) => {
      if (!k) return 0;
      const d = Math.hypot(x - P.cx, y - P.cy);
      return d < GLOW ? (1 - d / GLOW) ** 2 * k : 0;
    };
    if (k) {
      const g = ctx.createRadialGradient(P.cx, P.cy, 0, P.cx, P.cy, GLOW * 1.2);
      g.addColorStop(0, `rgba(${GREEN},${(0.14 * k).toFixed(3)})`);
      g.addColorStop(0.45, `rgba(${GREEN},${(0.05 * k).toFixed(3)})`);
      g.addColorStop(1, `rgba(${GREEN},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(P.cx - GLOW * 1.2, P.cy - GLOW * 1.2, GLOW * 2.4, GLOW * 2.4);
    }
    // Whole field reacts to the pointer: parallax shift (bigger nodes shift more) and a speed boost while it moves.
    if (move) {
      const tx = P.inside ? -(P.cx - w / 2) * 0.06 : 0, ty = P.inside ? -(P.cy - h / 2) * 0.06 : 0;
      P.ox += (tx - P.ox) * 0.06; P.oy += (ty - P.oy) * 0.06;
      P.boost *= 0.94;
    }
    const sp = 1 + P.boost;
    for (const n of ns) {
      if (move) {
        n.x += n.vx * sp; n.y += n.vy * sp;
        if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
      }
      // Black hole: nodes fall toward the cursor and spiral around it, then spring back when it leaves.
      let tx = 0, ty = 0;
      if (move && P.inside) {
        const gx = P.cx - n.x - P.ox * n.r, gy = P.cy - n.y - P.oy * n.r, d = Math.hypot(gx, gy) || 1;
        if (d < WELL) {
          const f = (1 - d / WELL) ** 1.5;
          const pull = Math.min(0.9, f * 1.1) * GRAVITY, swirl = f * 0.35 * GRAVITY;
          tx = gx * pull - (gy / d) * swirl * d * 0.5; ty = gy * pull + (gx / d) * swirl * d * 0.5;
        }
      }
      n.ax += (tx - n.ax) * 0.09; n.ay += (ty - n.ay) * 0.09;
      n.dx = n.x + P.ox * n.r + n.ax; n.dy = n.y + P.oy * n.r + n.ay;
    }
    for (let i = 0; i < ns.length; i++) {
      for (let j = i + 1; j < ns.length; j++) {
        const dx = ns[i].dx - ns[j].dx, dy = ns[i].dy - ns[j].dy, d = Math.hypot(dx, dy);
        if (d < LINK) {
          const boost = lit((ns[i].dx + ns[j].dx) / 2, (ns[i].dy + ns[j].dy) / 2);
          ctx.strokeStyle = `rgba(${GREEN},${((1 - d / LINK) * (0.16 + boost * 0.7)).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(ns[i].dx, ns[i].dy); ctx.lineTo(ns[j].dx, ns[j].dy); ctx.stroke();
        }
      }
    }
    for (const n of ns) {
      const b = lit(n.dx, n.dy);
      ctx.fillStyle = `rgba(${GREEN},${(0.55 + b * 0.45).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(n.dx, n.dy, n.r + b * 2.2, 0, Math.PI * 2); ctx.fill();
      // Nodes near the cursor reach out to it.
      if (b > 0.02) {
        ctx.strokeStyle = `rgba(${GREEN},${(b * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(n.dx, n.dy); ctx.lineTo(P.cx, P.cy); ctx.stroke();
      }
    }
    if (k) {
      ctx.fillStyle = `rgba(${GREEN},${(0.9 * k).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(P.cx, P.cy, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  };

  const ref = useCanvasSize((ctx, size) => {
    state.current = { ctx, size };
    const count = Math.max(24, Math.min(70, Math.round((size.w * size.h) / 22000)));
    nodes.current = Array.from({ length: count }, () => ({
      x: Math.random() * size.w, y: Math.random() * size.h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: 0.8 + Math.random() * 1.2, dx: 0, dy: 0, ax: 0, ay: 0,
    }));
    if (reduced) draw(ctx, size, false);
  });

  useEffect(() => {
    const s = state.current;
    if (!s) return;
    if (reduced) { draw(s.ctx, s.size, false); return; }
    const P = ptr.current;
    const onMove = (e: PointerEvent) => {
      if (!P.inside) { P.cx = e.clientX; P.cy = e.clientY; }
      P.boost = Math.min(P.boost + Math.hypot(e.movementX, e.movementY) * 0.05, 6);
      P.x = e.clientX; P.y = e.clientY; P.inside = true;
    };
    const onLeave = () => { P.inside = false; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    let raf = 0;
    const loop = () => {
      const cur = state.current;
      if (cur) draw(cur.ctx, cur.size, true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}
