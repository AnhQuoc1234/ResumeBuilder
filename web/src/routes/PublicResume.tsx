import { useParams } from 'react-router-dom';
import { RESUMES } from '../mocks/data';
import { Download } from '../components/icons';

// Public read-only résumé view (FR-1.9). Resolves a share slug; renders only
// render-safe fields — no account data. Outside the app shell by design.
export default function PublicResume() {
  const { slug } = useParams();
  const resume = RESUMES.find((r) => r.shareSlug === slug) ?? RESUMES[0];
  const { contact } = resume;

  return (
    <div className="doc-page">
      <div className="doc-bar">
        <div className="row" style={{ gap: 10 }}>
          <div className="brand__mark" style={{ width: 26, height: 26, borderRadius: 8 }} aria-hidden />
          <span>Shared via <strong>Career Toolkit</strong></span>
        </div>
        <button className="btn btn--outline btn--sm" onClick={() => window.print()}>
          <Download width={16} height={16} /> Download PDF
        </button>
      </div>

      <article className="doc">
        <header>
          <h1 className="doc__name">{contact.name}</h1>
          <div className="doc__contact">
            {contact.email} · {contact.phone} · {contact.location}
            {contact.links.length > 0 && <> · {contact.links.join(' · ')}</>}
          </div>
        </header>

        <section className="doc__section">
          <h3>Summary</h3>
          <p className="muted" style={{ color: 'var(--ink-soft)' }}>{resume.summary}</p>
        </section>

        <section className="doc__section">
          <h3>Skills</h3>
          <div className="row-wrap">
            {resume.skills.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </section>

        <section className="doc__section">
          <h3>Experience</h3>
          {resume.experience.map((exp, i) => (
            <div key={i} className="doc__job">
              <div className="doc__job-head">
                <span className="doc__job-title">{exp.title} · {exp.company}</span>
                <span className="doc__job-dates">{exp.start} – {exp.end}</span>
              </div>
              <ul>
                {exp.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="doc__section">
          <h3>Education</h3>
          {resume.education.map((ed, i) => (
            <div key={i} className="doc__job-head">
              <span className="doc__job-title">{ed.school} · {ed.degree}</span>
              <span className="doc__job-dates">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
