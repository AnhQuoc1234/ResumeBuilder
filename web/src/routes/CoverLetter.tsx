import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { RESUMES, SAMPLE_COVER_LETTER } from '../mocks/data';
import { Sparkles, Download, Mail } from '../components/icons';

export default function CoverLetter() {
  const [resumeId, setResumeId] = useState(RESUMES[0].id);
  const [role, setRole] = useState('AI Engineer');
  const [jd, setJd] = useState('');
  const [letter, setLetter] = useState('');
  const [busy, setBusy] = useState(false);

  const generate = () => {
    setBusy(true);
    setLetter('');
    setTimeout(() => {
      setLetter(SAMPLE_COVER_LETTER);
      setBusy(false);
    }, 900);
  };

  return (
    <>
      <PageHeader
        title="Cover Letter Generator"
        subtitle="Pick a résumé and paste the job description — Bedrock drafts a tailored letter you can edit and download."
      />

      <div className="grid grid--split">
        <div className="card card--pad stack">
          <label className="field">
            <span className="label">Base résumé</span>
            <select className="select" value={resumeId} onChange={(e) => setResumeId(e.target.value)}>
              {RESUMES.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="label">Target role</span>
            <input className="input" value={role} onChange={(e) => setRole(e.target.value)} />
          </label>

          <label className="field">
            <span className="label">Job description</span>
            <textarea
              className="textarea"
              style={{ minHeight: 200 }}
              placeholder="Paste the job description here…"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
            <span className="hint">The more detail you paste, the more tailored the draft.</span>
          </label>

          <button className="btn btn--gradient btn--lg btn--block" onClick={generate} disabled={busy}>
            <Sparkles width={18} height={18} /> {busy ? 'Generating…' : 'Generate cover letter'}
          </button>
        </div>

        <div className="card">
          <div className="card__head">
            <span className="card__title">Draft</span>
            {letter && (
              <button className="btn btn--outline btn--sm" onClick={() => window.print()}>
                <Download width={16} height={16} /> Download
              </button>
            )}
          </div>
          <div className="card__body">
            {busy ? (
              <div className="empty">
                <div className="empty__icon"><Sparkles /></div>
                <div className="strong">Drafting your letter…</div>
                <div className="muted">Combining your résumé with the role context.</div>
              </div>
            ) : letter ? (
              <textarea
                className="textarea"
                style={{ minHeight: 460, lineHeight: 1.7 }}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
              />
            ) : (
              <div className="empty">
                <div className="empty__icon"><Mail /></div>
                <div className="strong">No draft yet</div>
                <div className="muted">Fill in the details and hit generate to see a tailored letter here.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
