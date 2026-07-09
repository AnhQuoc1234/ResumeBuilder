import { Routes, Route, Navigate } from 'react-router-dom';
import ResumeBuilder from './routes/ResumeBuilder';
import CoverLetter from './routes/CoverLetter';
import Scoring from './routes/Scoring';
import LinkedIn from './routes/LinkedIn';
import Interview from './routes/Interview';
import PublicResume from './routes/PublicResume';

// One route per feature. The public share view (/r/:slug) is intentionally
// outside any auth guard (FR-1.9).
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/resume" replace />} />
      <Route path="/resume" element={<ResumeBuilder />} />
      <Route path="/cover-letter" element={<CoverLetter />} />
      <Route path="/scoring" element={<Scoring />} />
      <Route path="/linkedin" element={<LinkedIn />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/r/:slug" element={<PublicResume />} />
    </Routes>
  );
}
