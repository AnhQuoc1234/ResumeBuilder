import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ScoreRing from '../components/ScoreRing';
import { RESUMES, ROLES, SAMPLE_SCORE, type ScoreResult } from '../mocks/data';
import { Gauge, Check, X, Sparkles } from '../components/icons';

export default function Scoring() {
  const [resumeId, setResumeId] = useState(RESUMES[0].id);
  const [role, setRole] = useState(ROLES[0]);
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [busy, setBusy] = useState(false);

  const run = () => {
    setBusy(true);
    setResult(null);
    setTimeout(() => {
      setResult({ ...SAMPLE_SCORE, role });
      setBusy(false);
    }, 950);
  };

  return (
    <>
      <PageHeader
        title="Resume Scoring"
        subtitle="A three-agent pipeline analyzes the role, extracts keywords, then scores your résumé deterministically — every point is explainable."
      />

      <div className="grid grid--split">
        <div className="card card--pad stack">
          <label className="field">
            <span className="label">Résumé</span>
            <select className="select" value={resumeId} onChange={(e) => setResumeId(e.target.value)}>
              {RESUMES.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="label">Target role</span>
            <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>

          <button className="btn btn--gradient btn--lg btn--block" onClick={run} disabled={busy}>
            <Gauge width={18} height={18} /> {busy ? 'Scoring…' : 'Score résumé'}
          </button>

          <div className="hint">
            Agents: Role Analyzer → Keyword Extractor (Bedrock) → Scorer (deterministic).
          </div>
        </div>

        <div className="card card--pad">
          {busy ? (
            <div className="empty">
              <div className="empty__icon"><Sparkles /></div>
              <div className="strong">Running the scoring agents…</div>
            </div>
          ) : result ? (
            <div className="stack">
              <div className="row" style={{ gap: 28, alignItems: 'center' }}>
                <ScoreRing value={result.score} caption={`vs ${result.role}`} />
                <div className="grid grid--2" style={{ flex: 1, gap: 12 }}>
                  {result.categories.map((c) => (
                    <div key={c.name} className="stat">
                      <span className="stat__num">{c.value}</span>
                      <span className="stat__cap">{c.name}</span>
                      <div className="bar" style={{ marginTop: 6 }}>
                        <span style={{ width: `${c.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="hr" />

              <div>
                <div className="between" style={{ marginBottom: 10 }}>
                  <span className="label" style={{ color: '#0b8a63' }}>
                    Matched keywords · {result.matched.length}
                  </span>
                </div>
                <div className="row-wrap">
                  {result.matched.map((k) => (
                    <span key={k} className="kw kw--hit"><Check width={14} height={14} /> {k}</span>
                  ))}
                </div>
              </div>

              <div>
                <div className="between" style={{ margin: '14px 0 10px' }}>
                  <span className="label" style={{ color: '#c0392f' }}>
                    Missing keywords · {result.missing.length}
                  </span>
                </div>
                <div className="row-wrap">
                  {result.missing.map((k) => (
                    <span key={k} className="kw kw--miss"><X width={14} height={14} /> {k}</span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="empty">
              <div className="empty__icon"><Gauge /></div>
              <div className="strong">No score yet</div>
              <div className="muted">Choose a résumé and role, then run the scorer.</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
