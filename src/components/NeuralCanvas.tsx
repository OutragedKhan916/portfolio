'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useCanvasSize, type Size } from '../hooks/useCanvas';
import { CHALK } from '../lib/colors';

type Node = { x: number; y: number; vx: number; vy: number; r: number };
const LINK = 150;

/** Faint drifting constellation behind the whole app. Static when the user prefers reduced motion. */
export function NeuralCanvas() {
  const reduced = useReducedMotion();
  const nodes = useRef<Node[]>([]);
  const state = useRef<{ ctx: CanvasRenderingContext2D; size: Size } | null>(null);

  const draw = (ctx: CanvasRenderingContext2D, { w, h }: Size, move: boolean) => {
    ctx.clearRect(0, 0, w, h);
    const ns = nodes.current;
    for (const n of ns) {
      if (move) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
      }
    }
    for (let i = 0; i < ns.length; i++) {
      for (let j = i + 1; j < ns.length; j++) {
        const dx = ns[i].x - ns[j].x, dy = ns[i].y - ns[j].y, d = Math.hypot(dx, dy);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(${CHALK},${((1 - d / LINK) * 0.16).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(ns[i].x, ns[i].y); ctx.lineTo(ns[j].x, ns[j].y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = `rgba(${CHALK},.55)`;
    for (const n of ns) { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); }
  };

  const ref = useCanvasSize((ctx, size) => {
    state.current = { ctx, size };
    const count = Math.max(24, Math.min(70, Math.round((size.w * size.h) / 22000)));
    nodes.current = Array.from({ length: count }, () => ({
      x: Math.random() * size.w, y: Math.random() * size.h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: 0.8 + Math.random() * 1.2,
    }));
    if (reduced) draw(ctx, size, false);
  });

  useEffect(() => {
    const s = state.current;
    if (!s) return;
    if (reduced) { draw(s.ctx, s.size, false); return; }
    let raf = 0;
    const loop = () => {
      const cur = state.current;
      if (cur) draw(cur.ctx, cur.size, true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}
