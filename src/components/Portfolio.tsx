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
  const timers = useRef<number[]>([]);
  const activeRef = useRef(active);
  const refs = useRef<Partial<Record<PanelId, HTMLElement | null>>>({});
  const firstRender = useRef(true);

  activeRef.current = active;

  // Deep link: /#projects opens that panel.
  useEffect(() => {
    const read = () => { const h = window.location.hash.slice(1); if (isPanel(h)) setActive(h); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  // Move focus into the new panel so keyboard and screen-reader users land in it.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    refs.current[active]?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const go = useCallback((id: PanelId) => {
    if (id === activeRef.current) return;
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
      <NeuralCanvas />
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); refs.current[activeRef.current]?.focus(); }}>Skip to content</a>

      <nav className="tabs" aria-label="Sections">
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

      <main id="main" className="app">
        {panel('home', 'panel--home', <HomePanel go={go} openContact={openContact} />)}
        {panel('projects', '', <ProjectsPanel />)}
        {panel('experience', '', <ExperiencePanel />)}
        {panel('about', '', <AboutPanel go={go} />)}
      </main>

      <div className={`curtain${curtain.on ? ' on' : ''}`} aria-hidden="true"><span>{curtain.text}</span></div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <Layer0Modal onContact={openContact} />
    </>
  );
}
