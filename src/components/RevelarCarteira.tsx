'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function RevelarCarteira({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const alvo = ref.current;
    if (!alvo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (alvo.getBoundingClientRect().top < window.innerHeight / 2) return;
    alvo.dataset.estado = 'escondida';
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada?.isIntersecting) return;
        alvo.dataset.estado = 'revelando';
        observador.disconnect();
      },
      { rootMargin: '0px 0px -50% 0px' },
    );
    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
