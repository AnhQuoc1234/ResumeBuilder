import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { LINKEDIN_SUGGESTIONS, type Suggestion } from '../mocks/data';
import { Linkedin, Sparkles, Check, Bulb, Alert } from '../components/icons';

const META: Record<Suggestion['severity'], { badge: string; icon: typeof Check; tint: string; label: string }> = {
  strong: { badge: 'badge--success', icon: Check, tint: 'var(--success-050)', label: 'Strength' },
  improve: { badge: 'badge--warning', icon: Bulb, tint: 'var(--warning-050)', label: 'Improve' },
  missing: { badge: 'badge--danger', icon: Alert, tint: 'var(--danger-050)', label: 'Missing' },
};

export default function LinkedIn() {
  const [text, setText] = useState('');
  const [results, setResults] = useState<Suggestion[] | null>(null);
  const [busy, setBusy] = useState(false);

  const analyze = () => {
    setBusy(true);
    setResults(null);
    setTimeout(() => {
      setResults(LINKEDIN_SUGGESTIONS);
      setBusy(false);
    }, 900);
  };

  const completeness = results ? 68 : 0;

  return (
    <>
      <PageHeader
        title="LinkedIn Analyzer"
        subtitle="Paste your profile text — About, Experience, Skills — and get concrete suggestions. Nothing is scraped or stored."
      />

      <div className="grid grid--split">
        <div className="card card--pad stack">
          <label className="field">
            <span className="label">Profile text</span>
            <textarea
              className="textarea"
              style={{ minHeight: 280 }}
              placeholder="Paste your About, Experience, and Skills sections here…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <span className="hint">Manual paste only — no automated scraping (LinkedIn ToS).</span>
          </label>
          <button className="btn btn--gradient btn--lg btn--block" onClick={analyze} disabled={busy}>
            <Sparkles width={18} height={18} /> {busy ? 'Analyzing…' : 'Analyze profile'}
          </button>
        </div>

        <div className="card card--pad">
          {busy ? (
            <div className="empty">
              <div className="empty__icon"><Sparkles /></div>
              <div className="strong">Reviewing your profile…</div>
            </div>
          ) : results ? (
            <div className="stack">
              <div className="between">
                <div>
                  <div className="stat__cap">Profile completeness</div>
                  <div className="stat__num">{completeness}%</div>
                </div>
                <span className="badge badge--warning">Room to improve</span>
              </div>
              <div className="bar"><span style={{ width: `${completeness}%` }} /></div>
              <hr className="hr" />
              <div className="stack-sm">
                {results.map((s, i) => {
                  const m = META[s.severity];
                  const Icon = m.icon;
                  return (
                    <div key={i} className="suggest">
                      <div className="suggest__icon" style={{ background: m.tint }}>
                        <Icon width={18} height={18} />
                      </div>
                      <div>
                        <div className="row" style={{ gap: 8 }}>
                          <span className="strong">{s.title}</span>
                          <span className={'badge ' + m.badge}>{m.label}</span>
                        </div>
                        <div className="muted" style={{ fontSize: '0.9rem', marginTop: 3 }}>{s.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="empty">
              <div className="empty__icon"><Linkedin /></div>
              <div className="strong">No analysis yet</div>
              <div className="muted">Paste your profile text and run the analyzer.</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
