'use client';

import { site } from '../data/site';
import type { PanelId } from './panels';

export function AboutPanel({ go }: { go: (id: PanelId) => void }) {
  const { about, skills, education, recognition } = site;
  return (
    <div className="container">
      <h2 className="section-heading">03 / About, skills and education</h2>

      <div className="about-grid">
        <div className="about-text">
          <p className="about-headline">{about.headline}</p>
          {about.body.map((p) => <p key={p} className="muted">{p}</p>)}
          <a className="btn btn--primary" href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>View selected projects <span aria-hidden="true">→</span></a>
        </div>

        <div className="about-stats">
          <div className="console surface-graphene" role="group" aria-label="Quick facts">
            <p className="console__head mono meta">adam@portfolio ~ profile</p>
            <dl className="console__body mono">
              {about.console.map(([k, v]) => (
                <div key={k} className="console__line"><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
          <dl className="stats">
            {about.stats.map((s) => (
              <div key={s.label} className="stat surface-graphene">
                <dt className="meta">{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <h3 className="sub-heading">Core skills</h3>
      <div className="skill-grid">
        {skills.map((s, i) => (
          <article key={s.title} className="skill surface-graphene">
            <h4>{s.title}<span className="mono meta">0{i + 1}</span></h4>
            <ul className="points">
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <h3 className="sub-heading">Education and recognition</h3>
      <div className="edu-grid">
        <article className="edu surface-chalk">
          <h4>{education.degree}</h4>
          <p className="muted">{education.school}</p>
          <p className="meta mono">{education.dates}</p>
          <p>{education.details}</p>
          <p className="strong">{education.highlight}</p>
        </article>
        <article className="edu surface-chalk">
          <h4>Awards and honors</h4>
          <ul className="points">
            {recognition.awards.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <h4 className="edu__sub">Certifications</h4>
          <ul className="points">
            {recognition.certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </article>
      </div>
    </div>
  );
}
