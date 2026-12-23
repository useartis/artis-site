'use client';

import { useEffect } from 'react';

// Cada cena para na tela e a próxima sobe por cima. Cena mais alta que a tela rola até o fim antes de parar.
export function Folhas() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cenas = [...document.querySelectorAll<HTMLElement>('.cena')];
    const medir = () => {
      for (const cena of cenas) {
        cena.style.setProperty('--preso', `${Math.min(0, window.innerHeight - cena.offsetHeight)}px`);
      }
    };
    // o Tab não rola até um item coberto pela cena seguinte
    const revelar = ({ target }: FocusEvent) => {
      if (!(target instanceof HTMLElement)) return;
      const cena = target.closest<HTMLElement>('.cena');
      if (!cena) return;
      const { left, top, width, height } = target.getBoundingClientRect();
      const naFrente = document.elementFromPoint(left + width / 2, top + height / 2)?.closest('.cena');
      if (naFrente && naFrente !== cena) document.getElementById(cena.dataset.cena ?? '')?.scrollIntoView();
    };
    const observador = new ResizeObserver(medir);
    cenas.forEach((cena) => observador.observe(cena));
    window.addEventListener('resize', medir);
    document.addEventListener('focusin', revelar);
    medir();
    document.documentElement.classList.add('folhas');
    return () => {
      observador.disconnect();
      window.removeEventListener('resize', medir);
      document.removeEventListener('focusin', revelar);
      document.documentElement.classList.remove('folhas');
    };
  }, []);

  return null;
}
