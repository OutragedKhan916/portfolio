'use client';

import { useEffect, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { site, type PersonnelBar, type PersonnelGroup } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GojoModel } from './GojoModel';

type Live = Partial<Record<NonNullable<PersonnelBar['key']>, number>>;

const user = site.links.github.split('/').pop();
const fmt = (b: PersonnelBar, n: number) => `${n.toFixed(b.decimals ?? 0)}${b.suffix ?? ''}${b.of ? ` / ${b.of}` : ''}`;

const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

// Each quarter turn of the character selects one of these stat sets (the round buttons select them too).
const VIEWS = [
  { title: 'Profile', group: 0, mark: <svg {...icon}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg> },
  { title: 'Community', group: 1, mark: <svg {...icon}><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 1 3 3 3 5" /></svg> },
  { title: 'GitHub', group: 2, mark: <svg {...icon}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></svg> },
  { title: 'Fun stats', group: 3, mark: <svg {...icon}><path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M9 3v3M13 3v3" /></svg> },
];

/**
 * Character window, styled like the site's terminal: the turnable 3D character in a tall portrait on the left, level, basic stats and
 * the selected stat set on the right. Moving the mouse across the portrait turns the character.
 */
export function CharacterStage({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const { personnel } = site.about;
  const groups = personnel.groups as PersonnelGroup[];
  const [live, setLive] = useState<Live>({});
  const [p, setP] = useState(0);
  const [deg, setDeg] = useState<{ pct: number; level: number } | null>(null);
  const [tab, setTab] = useState<'info' | 'skills'>('info');
  const [bonus, setBonus] = useState<Record<string, number>>({});

  // `x` (0..1) sets the turn: 0 front, .25 facing right, .5 back, .75 facing left, 1 front again.
  const [x, setX] = useState(0);
  const [shift, setShift] = useState(0);
  const yaw = x * 360;
  const view = Math.floor((yaw + 45) / 90) % VIEWS.length;
  const v = VIEWS[view];

  useEffect(() => {
    const t0 = Date.parse(personnel.degree.start), t1 = Date.parse(personnel.degree.end), now = Date.now();
    setDeg({ pct: Math.max(0, Math.min(1, (now - t0) / (t1 - t0))), level: Math.floor((now - t0) / (365.25 * 864e5)) + 1 });
  }, [personnel.degree]);

  useEffect(() => {
    const get = (url: string) => fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then((r) => (r.ok ? r.json() : Promise.reject()));
    Promise.allSettled([
      get(`https://api.github.com/users/${user}`),
      get(`https://api.github.com/search/commits?q=author:${user}&per_page=1`),
      get(`https://api.github.com/search/issues?q=author:${user}+type:pr&per_page=1`),
    ]).then(([u, c, pr]) => {
      const next: Live = {};
      if (u.status === 'fulfilled') next.repos = u.value.public_repos;
      if (c.status === 'fulfilled') next.commits = c.value.total_count;
      if (pr.status === 'fulfilled') next.prs = pr.value.total_count;
      setLive(next);
    });
  }, []);

  // Numbers count up whenever the panel opens or a different stat set is selected.
  useEffect(() => {
    if (!active) { setP(0); return; }
    if (reduced) { setP(1); return; }
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const t = Math.min(1, (now - t0) / 600);
      setP(1 - (1 - t) ** 3);
      if (t < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, view]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setX(f);
    setShift((f - 0.5) * 70);
  };
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    setX(((view + d + 4) % 4) / 4);
  };

  const cgpa = groups[0].bars[0];
  const hasLive = Object.keys(live).length > 0;

  const statRow = (b: PersonnelBar) => {
    const value = ((b.key && live[b.key]) || b.value) + (bonus[b.label] ?? 0);
    const fun = v.group === 3;
    return (
      <li key={b.label} className="rpg-attr" style={{ '--f': Math.min(1, value / b.max) } as CSSProperties}>
        <span className="rpg-attr__name">{b.label}</span>
        <span className="rpg-attr__value mono" aria-label={fmt(b, value)}>{fmt(b, value * p)}</span>
        {fun && (
          <button type="button" className="rpg-plus" aria-label={`Add one to ${b.label}`} onClick={() => setBonus((s) => ({ ...s, [b.label]: (s[b.label] ?? 0) + 1 }))}>+</button>
        )}
      </li>
    );
  };

  return (
    <section className="char rpg" aria-label="Character sheet">
      <header className="rpg__title">
        <h3>adam@portfolio ~ character</h3>
        <span><span className="dot" aria-hidden="true" />online</span>
      </header>

      <div className="rpg__tabs" role="group" aria-label="Character sections">
        <button type="button" className="rpg__tab" aria-pressed={tab === 'info'} onClick={() => setTab('info')}>./profile</button>
        <button type="button" className="rpg__tab" aria-pressed={tab === 'skills'} onClick={() => setTab('skills')}>./skills</button>
      </div>

      <div className="rpg__body">
        <div
          className="rpg__portrait" tabIndex={0} role="group"
          aria-label={`Character, showing ${v.title}. Move the mouse left or right over it, or use the arrow keys, to turn it.`}
          onPointerMove={onMove} onPointerLeave={() => setShift(0)} onKeyDown={onKey}
        >
          <div className="rpg__model" style={{ translate: `${shift}px 0` }}>
            <GojoModel yaw={yaw} />
          </div>
          <p className="rpg__hint mono">Move your mouse to turn</p>
        </div>

        <div className="rpg__side">
          <p className="rpg__level"><span>LVL {deg?.level ?? '–'}</span><strong>{site.name}</strong></p>

          {tab === 'info' ? (
            <>
              <h4 className="rpg__head">Basic stats</h4>
              <dl className="rpg-basic">
                <div style={{ '--f': cgpa.value / cgpa.max } as CSSProperties}><dt>HP · CGPA</dt><dd>{fmt(cgpa, cgpa.value * p)}</dd></div>
                <div style={{ '--f': deg?.pct ?? 0 } as CSSProperties}><dt>XP · Degree</dt><dd>{deg ? `${Math.round(deg.pct * 100 * p)}%` : '–'}</dd></div>
                <div><dt>Class</dt><dd>{personnel.fields[1][1]}</dd></div>
              </dl>

              <h4 className="rpg__head">Stat sets</h4>
              <div className="rpg-sets">
                {VIEWS.map((s, i) => (
                  <button key={s.title} type="button" className="rpg-set" aria-pressed={view === i} onClick={() => setX(i / 4)}>
                    <span className="rpg-set__orb">{s.mark}</span>
                    <span>{s.title}</span>
                  </button>
                ))}
              </div>

              <h4 className="rpg__head">{v.title}{v.group === 2 && <span> · {hasLive ? 'live' : 'snapshot'}</span>}{v.group === 3 && <span> · estimates</span>}</h4>
              <ul className="rpg-attrs" key={view} aria-live="polite">
                {v.group === 0
                  ? [personnel.fields[2], ['Focus', 'Software · Security · Embedded']].map(([k, val]) => (
                      <li key={k} className="rpg-attr"><span className="rpg-attr__name">{k}</span><span className="rpg-attr__value">{val}</span></li>
                    ))
                  : groups[v.group].bars.map(statRow)}
              </ul>
            </>
          ) : (
            <>
              {site.skills.map((s) => (
                <div key={s.title} className="rpg-skill">
                  <h4 className="rpg__head">{s.title}</h4>
                  <p>{s.items.join(' · ')}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
