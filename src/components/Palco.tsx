'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { fontesProntas } from '../lib/medida.ts';

export type Quadro = {
  largo: boolean;
  // tamanho do desenho; o palco é escalado para caber na tela
  W: number;
  H: number;
  escala: number;
  // sobra à esquerda do desenho na tela, em px de tela
  sobra: number;
  calmo: boolean;
};

const LARGO = '(min-width: 1100px)';

function assinar(avisar: () => void) {
  const m = window.matchMedia(LARGO);
  m.addEventListener('change', avisar);
  return () => m.removeEventListener('change', avisar);
}

export function useLargo(): boolean {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(LARGO).matches,
    () => true,
  );
}

type Props = {
  className?: string;
  // quanto de rolagem o palco fica preso, em alturas de tela
  telas: number;
  // chamada quando o palco está pronto ou muda de tamanho; devolve quem desenha cada posição da rolagem
  preparar: (palco: HTMLElement, quadro: Quadro) => (t: number) => void;
  children: ReactNode;
};

// Palco preso: o conteúdo é desenhado em 1440x900 (ou 390x844) e a rolagem controla tudo.
export function Palco({ className, telas, preparar, children }: Props) {
  const largo = useLargo();
  const secao = useRef<HTMLDivElement>(null);
  const preso = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const [pronto, setPronto] = useState(false);
  const [fontes, setFontes] = useState(false);

  useEffect(() => {
    let vivo = true;
    fontesProntas().then(() => vivo && setFontes(true));
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    const s = secao.current;
    const p = preso.current;
    const el = palco.current;
    if (!fontes || !s || !p || !el) return;
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)');
    const W = largo ? 1440 : 390;
    const H = largo ? 900 : 844;
    let desenha: (t: number) => void = () => {};
    const rolou = () => desenha(Math.max(0, Math.min(telas, -s.getBoundingClientRect().top / p.clientHeight)));
    const mediu = () => {
      const escala = Math.min(p.clientWidth / W, p.clientHeight / H);
      const sobra = (p.clientWidth - W * escala) / 2;
      el.style.transform = `translateX(${sobra}px) scale(${escala})`;
      desenha = preparar(el, { largo, W, H, escala, sobra, calmo: calmo.matches });
      rolou();
      setPronto(true);
    };
    mediu();
    window.addEventListener('scroll', rolou, { passive: true });
    window.addEventListener('resize', mediu);
    calmo.addEventListener('change', mediu);
    return () => {
      window.removeEventListener('scroll', rolou);
      window.removeEventListener('resize', mediu);
      calmo.removeEventListener('change', mediu);
    };
  }, [fontes, largo, telas, preparar]);

  return (
    <div
      ref={secao}
      className={className ? `palco-secao ${className}` : 'palco-secao'}
      style={{ '--telas': telas + 1 } as React.CSSProperties}
    >
      <div ref={preso} className="palco-preso">
        <div ref={palco} className={largo ? 'palco' : 'palco estreito'} data-pronto={pronto || undefined}>
          {children}
        </div>
      </div>
    </div>
  );
}
