'use client';

import { useEffect } from 'react';
import { cenas, type Tema } from '../lib/cenas.ts';
import { gsap, menosMovimento, ScrollTrigger } from '../lib/gsap.ts';

// O Safari pinta a faixa atrás da barra de endereço e a sobra da rolagem com a cor do body.
function pintarFundo() {
  const raiz = getComputedStyle(document.documentElement);
  // cor pronta: com var() o GSAP parte do transparente na troca seguinte, e a faixa pisca em branco
  const pintar = (tema: Tema) =>
    gsap.to(document.body, {
      backgroundColor: raiz.getPropertyValue(`--${tema}`).trim(),
      duration: menosMovimento() ? 0 : 0.3,
      overwrite: true,
    });
  cenas.forEach(({ id, pe }, i) => {
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: i === 0 ? 'top -1px' : 'top bottom',
      onEnter: () => pintar(pe),
      onLeaveBack: () => pintar(cenas[i - 1]?.pe ?? 'branco'),
    });
  });
}

// Cena com uma tela inteira de folga acima volta ao fluxo: o navegador não precisa mais desenhá-la embaixo das outras.
function soltarCobertas(folhas: HTMLElement[]) {
  folhas.slice(0, -1).forEach((folha, i) => {
    ScrollTrigger.create({
      trigger: `#${folhas[i + 1]?.dataset.cena}`,
      start: () => `top ${-window.innerHeight}px`,
      onEnter: () => folha.classList.add('solta'),
      onLeaveBack: () => folha.classList.remove('solta'),
    });
  });
}

// A cena que fica recua um pouco e o título da que chega sobe junto com ela.
function passar(folhas: HTMLElement[]) {
  folhas.slice(1).forEach((chega, i) => {
    const trigger = `#${chega.dataset.cena}`;
    gsap.to(folhas[i]!, {
      y: () => window.innerHeight * -0.14,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true },
    });
    gsap.from(chega.querySelector('.titulo'), {
      y: 48,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger, start: 'top 70%', once: true },
    });
  });
}

// o Tab não rola até um item coberto pela cena seguinte
function revelar({ target }: FocusEvent) {
  if (!(target instanceof HTMLElement)) return;
  const cena = target.closest<HTMLElement>('.cena');
  if (!cena) return;
  const { left, top, width, height } = target.getBoundingClientRect();
  const naFrente = document.elementFromPoint(left + width / 2, top + height / 2)?.closest('.cena');
  if (naFrente && naFrente !== cena) document.getElementById(cena.dataset.cena ?? '')?.scrollIntoView();
}

// Cada cena para na tela e a próxima sobe por cima. Cena mais alta que a tela rola até o fim antes de parar.
export function Folhas() {
  useEffect(() => {
    const contexto = gsap.context(pintarFundo);
    return () => {
      contexto.revert();
      gsap.killTweensOf(document.body);
      gsap.set(document.body, { clearProps: 'backgroundColor' });
    };
  }, []);

  useEffect(() => {
    if (menosMovimento()) return;
    const folhas = [...document.querySelectorAll<HTMLElement>('.cena')];
    const observador = new ResizeObserver((medidas) => {
      for (const { target } of medidas) {
        if (target instanceof HTMLElement) target.style.setProperty('--altura', `${target.offsetHeight}px`);
      }
      ScrollTrigger.refresh(true);
    });
    folhas.forEach((folha) => {
      folha.style.setProperty('--altura', `${folha.offsetHeight}px`);
      observador.observe(folha);
    });
    document.documentElement.classList.add('folhas');
    document.addEventListener('focusin', revelar);
    const contexto = gsap.context(() => {
      soltarCobertas(folhas);
      passar(folhas);
    });
    return () => {
      contexto.revert();
      observador.disconnect();
      document.removeEventListener('focusin', revelar);
      document.documentElement.classList.remove('folhas');
    };
  }, []);

  return null;
}
