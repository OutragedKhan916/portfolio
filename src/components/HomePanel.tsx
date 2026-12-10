'use client';

import { site } from '../data/site';
import { TwinDock } from './TwinDock';
import { HiddenOrb } from './HiddenOrb';
import type { PanelId } from './panels';

const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

type Props = { go: (id: PanelId) => void; openContact: () => void };

/** Split name, mono captions, quick shortcuts, social rail, scroll cue and the ask dock. */
export function HomePanel({ go, openContact }: Props) {
  const [first, last] = site.name.split(' ');
  const { left, right } = site.captions;

  return (
    <>
      <div className="pills">
        <a className="pill" href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Projects <span aria-hidden="true">↓</span></a>
        <a className="pill" href={site.links.resume} target="_blank" rel="noopener noreferrer">CV <span aria-hidden="true">↗</span><span className="sr"> (opens in a new tab)</span></a>
      </div>

      <h1
      className="name"
      onPointerMove={(e) => {
        e.currentTarget.querySelectorAll<HTMLElement>('.name__word').forEach((w) => {
          const r = w.getBoundingClientRect();
          w.style.setProperty('--mx', `${e.clientX - r.left}px`);
          w.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      }}
      onPointerLeave={(e) => {
        e.currentTarget.querySelectorAll<HTMLElement>('.name__word').forEach((w) => {
          w.style.setProperty('--mx', '-999px');
          w.style.setProperty('--my', '-999px');
        });
      }}
    >
        <span className="name__col name__col--l">
          <span className="name__solid name__word"><span className="name__base">{first}</span><span className="name__alt" aria-hidden="true">{first}</span></span>
          <span className="caption" aria-hidden="true">{left.map((l) => <span key={l}>{l}</span>)}</span>
        </span>
        <span className="name__col name__col--r">
          <span className="name__outline name__word"><span className="name__base">{last}</span><span className="name__alt" aria-hidden="true">{last}</span></span>
          <span className="caption" aria-hidden="true">{right.map((l) => <span key={l}>{l}</span>)}</span>
        </span>
        <span className="sr">{site.role} at the {site.school}. Software developer and cybersecurity enthusiast.</span>
      </h1>

      <ul className="social" aria-label="Social links">
        <li>
          <a className="icon-btn" href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="Open GitHub" data-tip="Open GitHub">
            <svg {...icon}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
          </a>
        </li>
        <li>
          <a className="icon-btn" href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn" data-tip="Open LinkedIn">
            <svg {...icon}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
        </li>
        <li>
          <button className="icon-btn" type="button" onClick={openContact} aria-haspopup="dialog" aria-label="Email Adam" data-tip="Email Adam">
            <svg {...icon}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
          </button>
        </li>
      </ul>

      <TwinDock />

      <a className="scroll-cue" href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }} aria-label="Go to projects">
        <span>Scroll</span><i aria-hidden="true" />
      </a>

      <HiddenOrb />
    </>
  );
}
