'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PANELS, type PanelId } from './panels';
import { NeuralCanvas } from './NeuralCanvas';
import { HomePanel } from './HomePanel';
import { ProjectsPanel } from './ProjectsPanel';
import { ExperiencePanel } from './ExperiencePanel';
import { AboutPanel } from './AboutPanel';
import { ContactModal } from './ContactModal';
import { Layer0Modal } from './Layer0Modal';

const isPanel = (v: string): v is PanelId => PANELS.some((p) => p.id === v);

/**
 * Single-screen app: four full-height panels switched from the section nav,
 * with a title curtain between them (skipped for reduced motion).
 */
export function Portfolio() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<PanelId>('home');
  const [curtain, setCurtain] = useState({ text: '', on: false });
  const [contactOpen, setContactOpen] = useState(false);
  // True from the very first render (including server HTML) until "Enter portfolio" is pressed, so tabs and links
  // cannot be used in the moment before the popup opens, e.g. right after a refresh.
  const [gated, setGated] = useState(true);
  const gatedRef = useRef(true);
  gatedRef.current = gated;
  const timers = useRef<number[]>([]);
  const activeRef = useRef(active);
  const refs = useRef<Partial<Record<PanelId, HTMLElement | null>>>({});
  const firstRender = useRef(true);

  activeRef.current = active;

  // Deep link: /#projects opens that panel.
  useEffect(() => {
    const read = () => { const h = window.location.hash.slice(1); if (isPanel(h)) setActive(h); };
    // The first read (a /#projects deep link) is fine. Later hash changes wait until the welcome popup is dismissed.
    const onHash = () => { if (!gatedRef.current) read(); };
    read();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Move focus into the new panel so keyboard and screen-reader users land in it.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    refs.current[active]?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const go = useCallback((id: PanelId) => {
    if (id === activeRef.current || gatedRef.current) return;
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    const commit = () => { setActive(id); window.history.replaceState(null, '', `#${id}`); };
    if (reduced) { commit(); return; }
    setCurtain({ text: PANELS.find((p) => p.id === id)!.label, on: true });
    timers.current.push(
      window.setTimeout(commit, 260),
      window.setTimeout(() => setCurtain((c) => ({ ...c, on: false })), 620),
    );
  }, [reduced]);

  // Scroll past the end of a panel (wheel or swipe) to move to the next one; past the top to go back.
  useEffect(() => {
    const order = PANELS.map((p) => p.id);
    let acc = 0;
    let lockUntil = 0;

    const atEdge = (dir: number) => {
      const p = refs.current[activeRef.current];
      if (!p) return false;
      return dir > 0 ? p.scrollTop + p.clientHeight >= p.scrollHeight - 2 : p.scrollTop <= 0;
    };
    // True when the pointer is over a scrollable area inside the panel (project list, terminal output).
    // Scrolling there is never a page change, even once that area hits its end.
    const insideScroller = (start: EventTarget | null) => {
      let el = start as HTMLElement | null;
      const p = refs.current[activeRef.current];
      while (el && el !== p) {
        const oy = getComputedStyle(el).overflowY;
        const ox = getComputedStyle(el).overflowX;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) return true;
        if ((ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 1) return true;
        el = el.parentElement;
      }
      return false;
    };
    const step = (dir: number) => {
      const i = order.indexOf(activeRef.current) + dir;
      if (i < 0 || i >= order.length) return;
      lockUntil = performance.now() + 1000;
      acc = 0;
      go(order[i]);
    };

    // One scroll gesture = wheel events less than 150ms apart. A gesture only counts if it STARTED at the
    // panel edge, so scrolling down to the end and carrying on in the same flick stays on this page.
    // A short pause at the edge is required first, so reaching the end of a page never flips it straight away.
    const EDGE_PAUSE = 450;
    let lastWheel = 0;
    let gestureOk = false;
    let edgeSince = 0;
    let edgeDir = 0;
    const onWheel = (e: WheelEvent) => {
      if (gatedRef.current || document.querySelector('dialog[open]')) return;
      const now = performance.now();
      const dir = Math.sign(e.deltaY);
      if (dir && atEdge(dir)) { if (edgeDir !== dir || !edgeSince) { edgeDir = dir; edgeSince = now; } }
      else { edgeSince = 0; edgeDir = 0; }
      const newGesture = now - lastWheel > 150 || Math.sign(acc) !== dir;
      lastWheel = now;
      if (!dir) return;
      if (newGesture) { acc = 0; gestureOk = atEdge(dir) && !insideScroller(e.target) && now - edgeSince > EDGE_PAUSE; }
      if (!gestureOk || now < lockUntil) return;
      acc += e.deltaY;
      if (Math.abs(acc) > 160) step(dir);
    };

    let y0 = 0;
    let startTarget: EventTarget | null = null;
    let edgeAtStart = { up: false, down: false };
    const onStart = (e: TouchEvent) => {
      y0 = e.touches[0].clientY; startTarget = e.target;
      edgeAtStart = { up: atEdge(-1), down: atEdge(1) };
    };
    const onEnd = (e: TouchEvent) => {
      if (gatedRef.current || document.querySelector('dialog[open]') || performance.now() < lockUntil) return;
      const dy = y0 - e.changedTouches[0].clientY;
      const dir = Math.sign(dy);
      if (Math.abs(dy) < 70 || insideScroller(startTarget) || !(dir > 0 ? edgeAtStart.down : edgeAtStart.up)) return;
      step(dir);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [go]);

  const openContact = useCallback(() => setContactOpen(true), []);

  const panel = (id: PanelId, className: string, children: React.ReactNode) => {
    const on = active === id;
    return (
      <section
        key={id} id={id} ref={(el) => { refs.current[id] = el; }} tabIndex={-1}
        className={`panel ${className}${on ? ' is-active' : ''}`}
        aria-label={PANELS.find((p) => p.id === id)!.label} aria-hidden={!on} inert={!on}
      >
        {children}
      </section>
    );
  };

  return (
    <>
      <NeuralCanvas glow={active === 'home' ? 1 : 0.35} />
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); refs.current[activeRef.current]?.focus(); }}>Skip to content</a>

      <nav className="tabs" aria-label="Sections" inert={gated}>
        {PANELS.map((p) => (
          <a
            key={p.id} href={`#${p.id}`} className="tabs__link"
            aria-current={active === p.id ? 'page' : undefined}
            onClick={(e) => { e.preventDefault(); go(p.id); }}
          >
            {p.label}
          </a>
        ))}
      </nav>

      <main id="main" className="app" inert={gated}>
        {panel('home', 'panel--home', <HomePanel go={go} openContact={openContact} />)}
        {panel('projects', '', <ProjectsPanel />)}
        {panel('experience', '', <ExperiencePanel />)}
        {panel('about', '', <AboutPanel go={go} active={active === 'about'} />)}
      </main>

      <div className={`curtain${curtain.on ? ' on' : ''}`} aria-hidden="true"><span>{curtain.text}</span></div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <Layer0Modal onContact={openContact} onEnter={() => setGated(false)} />
    </>
  );
}
