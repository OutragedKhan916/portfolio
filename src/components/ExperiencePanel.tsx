import { site } from '../data/site';

export function ExperiencePanel() {
  const { education, recognition } = site;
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

      <h2 className="section-heading exp-head">Education</h2>
      <div className="erows">
        {education.rows.map((e) => (
          <article key={e.title} className="erow">
            <p className="meta mono">{e.dates}</p>
            <div>
              <h3>{e.title}</h3>
              <p className="muted">{e.school}</p>
            </div>
            <p className="muted">{e.text}</p>
          </article>
        ))}
      </div>

      <h2 className="section-heading exp-head">Awards &amp; honors</h2>
      <div className="acards">
        {recognition.cards.map((c) => (
          <article key={c.title} className="acard">
            <p className="acard__tag mono">{c.tag}</p>
            <h3>{c.title}</h3>
            <p className="muted">{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
