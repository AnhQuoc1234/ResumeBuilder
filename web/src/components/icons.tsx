// Minimal feather-style stroke icons as inline SVG. No dependency.
import type { SVGProps } from 'react';

type Icon = (p: SVGProps<SVGSVGElement>) => JSX.Element;

const base = (size: number, p: SVGProps<SVGSVGElement>) => ({
  width: p.width ?? size,
  height: p.height ?? size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...p,
});

export const FileText: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h6M9 9h1" />
  </svg>
);

export const Mail: Icon = (p) => (
  <svg {...base(20, p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Gauge: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    <path d="m13.4 10.6 3.6-3.6" />
    <path d="M3.5 18a9 9 0 1 1 17 0" />
  </svg>
);

export const Linkedin: Icon = (p) => (
  <svg {...base(20, p)}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 17v-7" />
  </svg>
);

export const Chat: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l.8-5.5A8 8 0 1 1 21 12Z" />
    <path d="M9 11h6M9 14h4" />
  </svg>
);

export const Upload: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 15V4M8 8l4-4 4 4" />
    <path d="M20 17v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
  </svg>
);

export const Download: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 4v11M8 11l4 4 4-4" />
    <path d="M20 17v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
  </svg>
);

export const Share: Icon = (p) => (
  <svg {...base(20, p)}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);

export const Plus: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Check: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="m20 6-11 11-5-5" />
  </svg>
);

export const X: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const Sparkles: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15l-1.9-4.1L5.5 9l4.6-1.4L12 3Z" />
    <path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
  </svg>
);

export const Send: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
  </svg>
);

export const Bulb: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.2 1 2.5h6c0-1.3.3-1.8 1-2.5A6 6 0 0 0 12 3Z" />
  </svg>
);

export const Alert: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M12 9v4M12 17h.01" />
    <path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  </svg>
);

export const Copy: Icon = (p) => (
  <svg {...base(20, p)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h8" />
  </svg>
);

export const ExternalLink: Icon = (p) => (
  <svg {...base(20, p)}>
    <path d="M15 3h6v6M21 3l-9 9" />
    <path d="M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
  </svg>
);

export const Mic: Icon = (p) => (
  <svg {...base(20, p)}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
  </svg>
);
