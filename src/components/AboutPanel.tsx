'use client';

import { site } from '../data/site';
import { ExternalLink } from './ExternalLink';
import { PANELS } from './panels';
import type { PanelId } from './panels';
import { CharacterStage } from './CharacterStage';

const ROW = 3;

export function AboutPanel({ go, active }: { go: (id: PanelId) => void; active: boolean }) {
  const { about, skills, recognition } = site;
  // Flatten the years into one ordered list, then cut it into rows of three. Rows read left→right, then right→left, and so on.
  const entries = recognition.timeline.flatMap((y) =>
    y.items.map((it, i) => ({ key: `${y.year}-${it.title}`, year: y.year, first: i === 0, tag: it.tag, title: it.title, detail: 'detail' in it ? (it.detail as string) : '' })),
  );
  const timelineRows = Array.from({ length: Math.ceil(entries.length / ROW) }, (_, r) => entries.slice(r * ROW, r * ROW + ROW));
  return (
    <div className="container">
      <h2 className="section-heading">03 / About, skills and education</h2>

      <div className="about-grid">
        <div className="about-text">
          <p className="about-headline">{about.headline}</p>
          {about.body.map((p) => <p key={p} className="muted">{p}</p>)}
          <a className="btn btn--primary" href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>View selected projects <span aria-hidden="true">→</span></a>
        </div>

      </div>

      <CharacterStage active={active} />

      <h3 className="sub-heading">Core skills</h3>
      <dl className="stacklist">
        {skills.map((s, i) => (
          <div key={s.title} className="stacklist__row">
            <dt><span className="mono">0{i + 1}</span>{s.title}</dt>
            <dd>
              <ul>
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="sub-heading">Education and recognition</h3>
      <ol className="tl" aria-label="Education and recognition timeline">
        {timelineRows.map((row, r) => (
          <li key={r} className={r % 2 ? 'tl__row tl__row--back' : 'tl__row'}>
            <ol className="tl__items">
              {row.map((it) => (
                <li key={it.key} className={it.first ? 'tl__item tl__item--first' : 'tl__item'}>
                  {it.first && <span className="tl__year" aria-label={it.year}>{it.year}</span>}
                  <span className="tl__tag mono">{it.tag}</span>
                  <span className="tl__title">{it.title}</span>
                  {it.detail && <span className="meta">{it.detail}</span>}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>

      <h3 className="sub-heading">Certifications</h3>
      <ol className="certs">
        {recognition.certifications.map((c) => {
          const [issuer, name] = c.split(': ');
          return (
            <li key={c}>
              <span className="certs__by mono">{issuer}</span>
              <span>{name}</span>
            </li>
          );
        })}
      </ol>

      <footer className="foot">
        <p className="foot__status mono">Open to internships · {site.school.includes('Sharjah') ? 'Sharjah, UAE' : site.school}</p>
        <p className="foot__name" aria-label={site.name}>
          <span className="foot__solid">{site.name.split(' ')[0].toUpperCase()}</span>{' '}
          <span className="foot__outline" aria-hidden="true">{site.name.split(' ').slice(1).join(' ').toUpperCase()}</span>
        </p>
        <div className="foot__cols">
          <div>
            <h3 className="foot__h mono">Email</h3>
            <a className="btn btn--primary" href={`mailto:${site.links.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
            <p className="muted foot__mail">{site.links.email}</p>
          </div>
          <nav aria-label="Sections">
            <h3 className="foot__h mono">Sections</h3>
            <ul>
              {PANELS.map((x) => (
                <li key={x.id}><a href={`#${x.id}`} onClick={(e) => { e.preventDefault(); go(x.id); }}>{x.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="foot__h mono">Elsewhere</h3>
            <ul>
              <li><ExternalLink href={site.links.resume}>Download CV <span aria-hidden="true">↗</span></ExternalLink></li>
              <li><ExternalLink href={site.links.github}>GitHub <span aria-hidden="true">↗</span></ExternalLink></li>
              <li><ExternalLink href={site.links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></ExternalLink></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
