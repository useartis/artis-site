const traco = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

export const Lupa = () => traco(<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></>);
export const Baixo = () => traco(<path d="M6 9l6 6 6-6" />);
export const Mais = () => traco(<path d="M12 5v14M5 12h14" />);
