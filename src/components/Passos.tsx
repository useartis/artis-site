'use client';

import { useCallback, useState, type ReactNode } from 'react';
import { cabe, tinta } from '../lib/medida.ts';
import { Palco, useLargo, type Quadro } from './Palco.tsx';
import './passos.css';

// data-texto é o que se mede; data-larga e data-estreita, a largura da tinta; data-base, a linha de base
function ajustar(palco: HTMLElement, largo: boolean) {
  palco.querySelectorAll<HTMLElement>('[data-texto]').forEach((el) => {
    const { texto = '', larga, estreita, baseLarga, baseEstreita } = el.dataset;
    const m = tinta(texto);
    const f = cabe(texto, Number(largo ? larga : estreita));
    el.style.fontSize = `${f}px`;
    el.style.marginLeft = `${(-m.l * f) / 100}px`;
    const base = largo ? baseLarga : baseEstreita;
    if (base) el.style.top = `${Number(base) - (m.b * f) / 100}px`;
  });
}

type Props = {
  className: string;
  total: number;
  children: (passo: number, largo: boolean) => ReactNode;
};

// Uma cena presa que anda um passo a cada tela de rolagem.
export function Passos({ className, total, children }: Props) {
  const largo = useLargo();
  const [passo, setPasso] = useState(0);

  const preparar = useCallback(
    (palco: HTMLElement, quadro: Quadro) => {
      ajustar(palco, quadro.largo);
      return (t: number) => setPasso(Math.min(total - 1, Math.round(t)));
    },
    [total],
  );

  return (
    <Palco className={`passos ${className}`} telas={total - 1} preparar={preparar}>
      <div className="grao sangria" />
      {children(passo, largo)}
    </Palco>
  );
}
