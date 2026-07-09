import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { RESUMES, type Resume } from '../mocks/data';
import { Upload, Download, Share, Plus, X, Check, Copy, ExternalLink } from '../components/icons';

export default function ResumeBuilder() {
  const [resumes, setResumes] = useState<Resume[]>(RESUMES);
  const [selectedId, setSelectedId] = useState(RESUMES[0].id);
  const selected = resumes.find((r) => r.id === selectedId) ?? resumes[0];

  const addVersion = (label: string) => {
    const base = selected;
    const id = Math.random().toString(36).slice(2, 8);
    const copy: Resume = { ...base, id, label, updated: 'just now', score: undefined, shareSlug: undefined };
    setResumes((rs) => [copy, ...rs]);
    setSelectedId(id);
  };

  return (
    <>
      <PageHeader
        title="Resume Builder"
        subtitle="Upload a résumé to parse it into structured fields, edit anything inline, then download or share a public link."
        actions={
          <>
            <button className="btn btn--outline" onClick={() => addVersion('New résumé — draft')}>
              <Plus width={17} height={17} /> New version
            </button>
            <button className="btn btn--gradient" onClick={() => addVersion('Imported résumé')}>
              <Upload width={17} height={17} /> Upload
            </button>
          </>
        }
      />

      <div className="grid grid--split">
        <div className="stack">
          <label className="dropzone" onClick={() => addVersion('Imported résumé')}>
            <div className="dropzone__icon">
              <Upload width={24} height={24} />
            </div>
            <div>
              <div className="strong">Drop a résumé here</div>
              <div className="hint">PDF or DOCX · parsed with Textract</div>
            </div>
          </label>

          <div className="stack-sm">
            <div className="nav__label" style={{ padding: '0 4px' }}>
              Your versions · {resumes.length}
            </div>
            {resumes.map((r) => (
              <button
                key={r.id}
                className={'pick' + (r.id === selectedId ? ' is-active' : '')}
                onClick={() => setSelectedId(r.id)}
              >
                <div className="between">
                  <span className="strong">{r.label}</span>
                  {typeof r.score === 'number' && <span className="badge badge--primary">{r.score}</span>}
                </div>
                <div className="faint" style={{ fontSize: '0.8rem', marginTop: 4 }}>
                  Updated {r.updated}
                </div>
              </button>
            ))}
          </div>
        </div>

        <ResumeEditor key={selected.id} resume={selected} />
      </div>
    </>
  );
}

function ResumeEditor({ resume }: { resume: Resume }) {
  const [contact, setContact] = useState(resume.contact);
  const [summary, setSummary] = useState(resume.summary);
  const [skills, setSkills] = useState(resume.skills);
  const [newSkill, setNewSkill] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const slug = resume.shareSlug ?? 'preview-only';
  const shareUrl = `${window.location.origin}/r/${slug}`;

  const addSkill = () => {
    const s = newSkill.trim();
    if (s && !skills.includes(s)) setSkills([...skills, s]);
    setNewSkill('');
  };
  const copyLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="card">
      <div className="card__head">
        <div className="row">
          <span className="card__title">{resume.label}</span>
          {typeof resume.score === 'number' && (
            <span className="badge badge--success">
              <span className="dot" /> Scored {resume.score}
            </span>
          )}
        </div>
        <div className="toolbar">
          <button className="btn btn--outline btn--sm" onClick={() => setShareOpen((v) => !v)}>
            <Share width={16} height={16} /> Share
          </button>
          <Link className="btn btn--primary btn--sm" to={`/r/${slug}`}>
            <Download width={16} height={16} /> Online résumé
          </Link>
        </div>
      </div>

      <div className="card__body stack">
        {shareOpen && (
          <div className="linkbox">
            <code>{shareUrl}</code>
            <button className="btn btn--ghost btn--sm" onClick={copyLink}>
              {copied ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <Link className="btn btn--ghost btn--sm" to={`/r/${slug}`}>
              <ExternalLink width={16} height={16} /> Open
            </Link>
          </div>
        )}

        <div className="grid grid--2">
          <Field label="Full name" value={contact.name} onChange={(name) => setContact({ ...contact, name })} />
          <Field label="Email" value={contact.email} onChange={(email) => setContact({ ...contact, email })} />
          <Field label="Phone" value={contact.phone} onChange={(phone) => setContact({ ...contact, phone })} />
          <Field label="Location" value={contact.location} onChange={(location) => setContact({ ...contact, location })} />
        </div>

        <div className="field">
          <span className="label">Summary</span>
          <textarea className="textarea" value={summary} onChange={(e) => setSummary(e.target.value)} />
        </div>

        <div className="field">
          <span className="label">Skills</span>
          <div className="row-wrap">
            {skills.map((s) => (
              <span key={s} className="chip">
                {s}
                <button aria-label={`Remove ${s}`} onClick={() => setSkills(skills.filter((x) => x !== s))}>
                  <X width={13} height={13} />
                </button>
              </span>
            ))}
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <input
              className="input"
              placeholder="Add a skill and press Enter"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            />
            <button className="btn btn--outline" onClick={addSkill}>
              <Plus width={16} height={16} /> Add
            </button>
          </div>
        </div>

        <hr className="hr" />

        <div className="field">
          <span className="label">Experience</span>
          <div className="stack-sm">
            {resume.experience.map((exp, i) => (
              <div key={i} className="card card--pad">
                <div className="between">
                  <div>
                    <div className="strong">{exp.title}</div>
                    <div className="muted" style={{ fontSize: '0.88rem' }}>{exp.company}</div>
                  </div>
                  <span className="badge">{exp.start} – {exp.end}</span>
                </div>
                <ul className="muted" style={{ margin: '10px 0 0', paddingLeft: '1.1rem', fontSize: '0.9rem' }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ marginBottom: 3 }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="field">
          <span className="label">Education</span>
          {resume.education.map((ed, i) => (
            <div key={i} className="between card card--pad">
              <div>
                <div className="strong">{ed.school}</div>
                <div className="muted" style={{ fontSize: '0.88rem' }}>{ed.degree}</div>
              </div>
              <span className="badge">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="field">
      <span className="label">{label}</span>
      <input className="input" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
