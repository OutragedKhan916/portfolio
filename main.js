(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const INK = '14,14,14';
  const CHALK = '244,242,236';

  /* ---------- Dotted landscape ---------- */
  const land = document.getElementById('landscape');
  const lctx = land.getContext('2d');
  let LW = 0, LH = 0, landRaf = 0;

  function sizeLand() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    LW = land.clientWidth; LH = land.clientHeight;
    land.width = LW * dpr; land.height = LH * dpr;
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function height(x, z, t) {
    return Math.sin(x * 0.012 + t * 0.5) * 0.5 +
           Math.sin(z * 0.9 + x * 0.006 - t * 0.35) * 0.35 +
           Math.sin(x * 0.027 - z * 0.5 + t * 0.2) * 0.15;
  }

  function drawLand(time) {
    const t = time / 1000;
    lctx.clearRect(0, 0, LW, LH);
    const rows = 22, gap = LW < 600 ? 22 : 28;
    const horizon = LH * 0.12;
    for (let r = 0; r < rows; r++) {
      const p = r / (rows - 1);                 // 0 far → 1 near
      const depth = Math.pow(p, 1.7);
      const y0 = horizon + depth * (LH - horizon - 12);
      const spacing = gap * (0.35 + depth * 1.4);
      const amp = 6 + depth * 34;
      const size = 0.6 + depth * 1.5;
      const alpha = 0.12 + depth * 0.7;
      lctx.fillStyle = `rgba(${INK},${alpha.toFixed(3)})`;
      const offset = (r % 2) * spacing * 0.5;
      for (let x = -spacing + offset; x < LW + spacing; x += spacing) {
        const y = y0 - height(x, r, t) * amp;
        lctx.beginPath();
        lctx.arc(x, y, size, 0, 6.2832);
        lctx.fill();
      }
    }
  }

  function loopLand(time) { drawLand(time); landRaf = requestAnimationFrame(loopLand); }
  function startLand() {
    cancelAnimationFrame(landRaf);
    sizeLand();
    if (reduced.matches) drawLand(4000); else landRaf = requestAnimationFrame(loopLand);
  }

  /* ---------- Layer 0 particle form (icosahedron) ---------- */
  const dlg = document.getElementById('layer0');
  const cv = document.getElementById('form');
  const ctx = cv.getContext('2d');
  const phi = (1 + Math.sqrt(5)) / 2;
  const verts = [];
  for (const a of [-1, 1]) for (const b of [-phi, phi]) {
    verts.push([0, a, b], [a, b, 0], [b, 0, a]);
  }
  const edges = [];
  for (let i = 0; i < verts.length; i++) for (let j = i + 1; j < verts.length; j++) {
    const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
    if (Math.abs(d - 2) < 0.01) edges.push([i, j]);
  }
  // Points sampled along every edge
  const PER_EDGE = 14;
  const pts = [];
  for (const [i, j] of edges) for (let k = 0; k <= PER_EDGE; k++) {
    const f = k / PER_EDGE, a = verts[i], b = verts[j];
    pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
  }
  const parts = pts.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, s: 1 }));

  let W = 0, H = 0, ang = 0.6, formRaf = 0, last = 0;
  const mouse = { x: -999, y: -999 };

  function sizeForm() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project() {
    const R = Math.min(W, H) * 0.34 / 1.902;
    const cy = Math.cos(ang), sy = Math.sin(ang);
    const cx = Math.cos(ang * 0.6), sx = Math.sin(ang * 0.6);
    for (let i = 0; i < pts.length; i++) {
      let [x, y, z] = pts[i];
      let x1 = x * cy + z * sy, z1 = -x * sy + z * cy;          // rotate Y
      let y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;          // rotate X
      const persp = 4.5 / (4.5 - z2 * 0.5);
      const p = parts[i];
      p.tx = W / 2 + x1 * R * persp;
      p.ty = H / 2 + y1 * R * persp;
      p.s = 0.9 + (z2 + 1.9) / 3.8 * 1.5;                        // nearer = larger
    }
  }

  function scatter() {
    for (const p of parts) {
      p.x = Math.random() * W; p.y = Math.random() * H; p.vx = p.vy = 0;
    }
  }

  function drawForm(dt) {
    ctx.clearRect(0, 0, W, H);
    project();
    ctx.fillStyle = `rgb(${CHALK})`;
    const still = reduced.matches;
    for (const p of parts) {
      if (still) { p.x = p.tx; p.y = p.ty; }
      else {
        p.vx += (p.tx - p.x) * 0.06; p.vy += (p.ty - p.y) * 0.06;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { const f = (1 - d2 / 6400) * 3.2, d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      ctx.globalAlpha = Math.min(1, 0.35 + p.s * 0.35);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 0.9, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!still) ang += dt * 0.00035;
  }

  function loopForm(t) {
    drawForm(Math.min(t - last, 50)); last = t;
    formRaf = requestAnimationFrame(loopForm);
  }
  function startForm() {
    cancelAnimationFrame(formRaf);
    sizeForm();
    if (reduced.matches) { drawForm(0); return; }
    scatter(); last = performance.now(); formRaf = requestAnimationFrame(loopForm);
  }
  function stopForm() { cancelAnimationFrame(formRaf); }

  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  cv.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });

  /* ---------- Modal behaviour (native <dialog>: focus trap, Esc, inert page) ---------- */
  const KEY = 'layer0-seen';
  const enter = document.getElementById('l0-enter');
  const contact = document.getElementById('l0-contact');
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch (_) {}

  enter.addEventListener('click', () => dlg.close());
  contact.addEventListener('click', () => dlg.close());
  // Click on backdrop closes
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    stopForm();
    try { sessionStorage.setItem(KEY, '1'); } catch (_) {}
  });

  if (!seen && typeof dlg.showModal === 'function') {
    dlg.showModal();
    startForm();
  }

  /* ---------- Resize + preference changes ---------- */
  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      sizeLand(); if (reduced.matches) drawLand(4000);
      if (dlg.open) { sizeForm(); if (reduced.matches) drawForm(0); }
    }, 100);
  });
  reduced.addEventListener('change', () => { startLand(); if (dlg.open) startForm(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(landRaf); else startLand(); });

  startLand();
})();
