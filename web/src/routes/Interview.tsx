import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { ROLES, INTERVIEW_SEED, INTERVIEW_FEEDBACK, type Turn } from '../mocks/data';
import { Send, Mic, Chat } from '../components/icons';

const NEXT_QUESTIONS = [
  'How would you keep Bedrock costs down without hurting answer quality?',
  'Tell me about a time you shipped an ML feature under ambiguity.',
  'How do you prevent PII from leaking into logs in a serverless app?',
];

export default function Interview() {
  const [role, setRole] = useState(ROLES[0]);
  const [started, setStarted] = useState(false);
  const [turns, setTurns] = useState<Turn[]>(INTERVIEW_SEED);
  const [draft, setDraft] = useState('');
  const [qIndex, setQIndex] = useState(0);

  const start = () => {
    setStarted(true);
    setTurns(INTERVIEW_SEED);
    setQIndex(0);
  };

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const nextQ = NEXT_QUESTIONS[qIndex % NEXT_QUESTIONS.length];
    setTurns((t) => [
      ...t,
      { role: 'user', text },
      { role: 'bot', text: nextQ, feedback: INTERVIEW_FEEDBACK },
    ]);
    setDraft('');
    setQIndex((i) => i + 1);
  };

  return (
    <>
      <PageHeader
        title="Interview Practice"
        subtitle="Run a text-based mock interview and get feedback on every answer. Voice mode is on the way."
        actions={
          <span className="badge">
            <Mic width={13} height={13} /> Voice — coming soon
          </span>
        }
      />

      {!started ? (
        <div className="card card--pad" style={{ maxWidth: 520, margin: '0 auto' }}>
          <div className="stack">
            <div className="empty" style={{ padding: 'var(--s-5)' }}>
              <div className="empty__icon"><Chat /></div>
              <div className="strong">Start a mock interview</div>
              <div className="muted">Pick a track and the interviewer will begin.</div>
            </div>
            <label className="field">
              <span className="label">Career track</span>
              <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <button className="btn btn--gradient btn--lg btn--block" onClick={start}>
              Start interview
            </button>
          </div>
        </div>
      ) : (
        <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="card__head">
            <span className="card__title">{role} · mock interview</span>
            <button className="btn btn--ghost btn--sm" onClick={() => setStarted(false)}>End</button>
          </div>
          <div className="card__body">
            <div className="chat">
              {turns.map((t, i) => (
                <div key={i} className={'msg msg--' + t.role}>
                  <div className="msg__avatar">{t.role === 'bot' ? 'AI' : 'You'}</div>
                  <div>
                    <div className="msg__bubble">{t.text}</div>
                    {t.feedback && <div className="msg__fb"><strong>Feedback: </strong>{t.feedback}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="composer">
            <input
              className="input"
              placeholder="Type your answer…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), send())}
            />
            <button className="btn btn--primary" onClick={send} disabled={!draft.trim()}>
              <Send width={17} height={17} /> Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
