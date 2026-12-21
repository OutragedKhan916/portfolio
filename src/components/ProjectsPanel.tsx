import { site, type Project } from '../data/site';
import { ExternalLink } from './ExternalLink';

const github = (p: Project) => p.links?.find((l) => l.href.includes('github.com'));
const liveSite = (p: Project) => p.links?.find((l) => !l.href.includes('github.com'));

/** Highlights as large cards on top, everything else as a list of rows. */
export function ProjectsPanel() {
  const main = site.projects.filter((p) => p.tier === 'main');
  const side = site.projects.filter((p) => p.tier === 'side');

  return (
    <div className="container">
      <h2 className="section-heading">01 / Pinned projects</h2>
      <p className="intro">{site.projectsIntro}</p>

      <div className="flag-grid">
        {main.map((p) => (
          <article key={p.title} className="proj flag">
            <div className="flag__top">
              <p className="flag__eyebrow mono">{p.kind}</p>
              <p className="flag__status mono"><span className="dot" aria-hidden="true" />{p.status}</p>
            </div>
            <h3 className="flag__title">{p.title}</h3>
            {p.subtitle && <p className="flag__sub">{p.subtitle}</p>}
            <p className="flag__desc">{p.description}</p>
            {p.usage && <p className="usage mono"><span aria-hidden="true">▲</span> {p.usage}</p>}
            {p.points && (
              <ul className="flag__features">
                {p.points.map((pt) => {
                  const [lead, ...rest] = pt.split(': ');
                  return (
                    <li key={pt}>
                      {rest.length ? <><strong>{lead}:</strong> {rest.join(': ')}</> : pt}
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="flag__foot">
              <ul className="flag__tags" aria-label="Tech stack">
                {p.stack.map((s) => <li key={s} className="mono">{s}</li>)}
              </ul>
              {p.links && (
                <div className="actions">
                  {p.links.map((l, i) => (
                    <ExternalLink key={l.href} className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`} href={l.href}>
                      {l.label} <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
        {/* Keeps the grid 2x2: any unfilled slot shows as an empty box. */}
        {Array.from({ length: Math.max(0, 4 - main.length) }, (_, i) => (
          <div key={i} className="flag-empty" aria-hidden="true"><span className="mono">Next project</span></div>
        ))}
      </div>

      <div className="rows-head">
        <h3 className="mono">01.2 / Side projects</h3>
        <span aria-hidden="true" />
      </div>

      <ul className="rows">
        {side.map((p) => {
          const open = liveSite(p) ?? github(p);
          const repo = github(p);
          return (
            <li key={p.title} className="prow">
              <div className="prow__main">
                <h4 className="prow__title">
                  {/* The link's ::after stretches over the whole row, so the row is one big click target. */}
                  {open
                    ? <ExternalLink className="prow__link" href={open.href}>{p.title}</ExternalLink>
                    : p.title}
                </h4>
                {p.subtitle && <p className="prow__sub">{p.subtitle}</p>}
                <p className="prow__desc">{p.description}</p>
                {p.usage && <p className="usage mono"><span aria-hidden="true">▲</span> {p.usage}</p>}
                <p className="prow__stack mono">{p.stack.join(' · ')}</p>
              </div>
              <div className="prow__meta">
                {liveSite(p) && <span className="prow__live mono"><span className="dot" aria-hidden="true" />Live</span>}
                {repo && (
                  <a className="icon-btn" href={repo.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} on GitHub`} data-tip="Open on GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                  </a>
                )}
                {p.year && <span className="prow__year mono">{p.year}</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
