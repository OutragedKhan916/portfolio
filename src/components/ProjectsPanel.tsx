import { site } from '../data/site';
import { ExternalLink } from './ExternalLink';

export function ProjectsPanel() {
  return (
    <div className="container">
      <h2 className="section-heading">01 / Selected projects</h2>
      <p className="intro">{site.projectsIntro}</p>

      <div className="proj-grid">
        {site.projects.map((p) => (
          <article key={p.title} className="proj surface-graphene">
            <div className="proj__top">
              <p className="meta mono">{p.kind}</p>
              <p className="status"><span className="dot" aria-hidden="true" />{p.status}</p>
            </div>
            <h3 className="proj__title">{p.title}</h3>
            {p.subtitle && <p className="proj__sub">{p.subtitle}</p>}
            <p className="muted">{p.description}</p>
            {p.points && (
              <ul className="points points--chev">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            )}
            <div className="proj__foot">
              <p className="meta mono">{p.stack.join(' · ')}</p>
              {p.links && (
                <div className="proj__links">
                  {p.links.map((l) => <ExternalLink key={l.href} className="link" href={l.href}>{l.label} <span aria-hidden="true">↗</span></ExternalLink>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
