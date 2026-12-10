'use client';

import { site } from '../data/site';
import type { PanelId } from './panels';
import { CharacterStage } from './CharacterStage';

export function AboutPanel({ go, active }: { go: (id: PanelId) => void; active: boolean }) {
  const { about, skills, recognition } = site;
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

      <h3 className="sub-heading">More about me</h3>
      <div className="more-grid">
        {about.more.map((m) => (
          <article key={m.title} className="more">
            <h4>{m.title}</h4>
            <p className="muted">{m.text}</p>
          </article>
        ))}
      </div>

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
      <div className="journey">
        {recognition.timeline.map((y) => (
          <section key={y.year} className="journey__year" aria-label={y.year}>
            <h4 className="journey__num">{y.year}</h4>
            <ol className="journey__list">
              {y.items.map((it) => (
                <li key={it.title} className="journey__item">
                  <span className="journey__tag mono">{it.tag}</span>
                  <span className="journey__title">{it.title}</span>
                  {'detail' in it && <span className="meta">{it.detail}</span>}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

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
    </div>
  );
}
