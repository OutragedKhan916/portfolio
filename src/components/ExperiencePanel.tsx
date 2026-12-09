import { site } from '../data/site';

export function ExperiencePanel() {
  return (
    <div className="container">
      <h2 className="section-heading">02 / Experience</h2>
      <div className="timeline">
        {site.experience.map((r) => (
          <article key={r.title} className="timeline__row">
            <p className="meta mono timeline__date">{r.dates}</p>
            <div>
              <h3>{r.title}</h3>
              <p className="muted">{r.org}</p>
            </div>
            <ul className="points">
              {r.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
