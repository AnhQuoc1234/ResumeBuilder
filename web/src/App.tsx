import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/AppShell';
import ResumeBuilder from './routes/ResumeBuilder';
import CoverLetter from './routes/CoverLetter';
import Scoring from './routes/Scoring';
import LinkedIn from './routes/LinkedIn';
import Interview from './routes/Interview';
import PublicResume from './routes/PublicResume';

// Feature screens live inside the app shell (sidebar + topbar). The public
// share view (/r/:slug) is intentionally outside any shell or auth guard (FR-1.9).
export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Navigate to="/resume" replace />} />
        <Route path="/resume" element={<ResumeBuilder />} />
        <Route path="/cover-letter" element={<CoverLetter />} />
        <Route path="/scoring" element={<Scoring />} />
        <Route path="/linkedin" element={<LinkedIn />} />
        <Route path="/interview" element={<Interview />} />
      </Route>
      <Route path="/r/:slug" element={<PublicResume />} />
    </Routes>
  );
}
