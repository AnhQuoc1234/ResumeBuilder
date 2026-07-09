import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { FileText, Mail, Gauge, Linkedin, Chat, Sparkles } from './icons';

const NAV = [
  { to: '/resume', label: 'Resume Builder', icon: FileText },
  { to: '/cover-letter', label: 'Cover Letter', icon: Mail },
  { to: '/scoring', label: 'Resume Scoring', icon: Gauge },
  { to: '/linkedin', label: 'LinkedIn Analyzer', icon: Linkedin },
  { to: '/interview', label: 'Interview Practice', icon: Chat },
];

export default function AppShell() {
  const { pathname } = useLocation();
  const current = NAV.find((n) => pathname.startsWith(n.to))?.label ?? 'Home';

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand__mark" aria-hidden />
          <div className="brand__name">
            Career Toolkit
            <small>AI-powered</small>
          </div>
        </div>

        <nav className="nav">
          <div className="nav__label">Workspace</div>
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => 'nav__item' + (isActive ? ' is-active' : '')}
            >
              <Icon width={19} height={19} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__foot">
          <div className="avatar">VA</div>
          <div style={{ minWidth: 0 }}>
            <div className="strong" style={{ fontSize: '0.86rem' }}>Vuong Quoc Anh</div>
            <div className="faint" style={{ fontSize: '0.76rem' }}>Free plan</div>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <span className="topbar__crumb">{current}</span>
          <div className="spacer" />
          <span className="badge badge--accent">
            <Sparkles width={13} height={13} /> Demo data
          </span>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
