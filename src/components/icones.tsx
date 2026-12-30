const tracos = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const Concordou = () => (
  <svg width="15" height="15" viewBox="0 0 14 14" aria-hidden="true">
    <circle cx="7" cy="7" r="6" fill="currentColor" />
    <path d="m4.4 7.2 1.8 1.8 3.4-3.8" stroke="#fff" strokeWidth="1.5" fill="none" />
  </svg>
);

export const NaoAbriu = () => (
  <svg width="15" height="15" viewBox="0 0 14 14" aria-hidden="true">
    <circle cx="7" cy="7" r="5.3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 1.9" />
  </svg>
);

export const Certo = () => (
  <svg className="ic" width="18" height="18" viewBox="0 0 16 16" {...tracos} strokeWidth="1.9" aria-hidden="true">
    <path d="m3.5 8.3 3 3 6-6.6" />
  </svg>
);

export const Seta = () => (
  <svg className="ic" width="18" height="18" viewBox="0 0 16 16" {...tracos} strokeWidth="1.5" aria-hidden="true">
    <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
  </svg>
);
