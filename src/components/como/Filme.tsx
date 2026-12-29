'use client';

import { useCallback } from 'react';
import { cabe, tinta } from '../../lib/medida.ts';
import { curva, mix } from '../../lib/rolagem.ts';
import { Palco, type Quadro } from '../Palco.tsx';
import { poe, um } from './cena.ts';

export function Filme() {
  const preparar = useCallback((el: HTMLElement, { largo, W, H, calmo, sobra, escala }: Quadro) => {
    const M = largo ? 32 : 24;
    const alto = largo ? 120 : 110;
    const f = cabe('18 segundos.', largo ? 1376 : 342);
    const fw = largo ? 1376 : 342;
    const fh = largo ? 774 : 428;
    const texto = um(el, '.filme-texto');
    um(texto, '.filme-antes').style.top = `${alto}px`;
    Object.assign(um(texto, '.g').style, {
      fontSize: `${f}px`,
      left: `${M - (tinta('18 segundos.').l * f) / 100}px`,
      top: `${alto + (largo ? 44 : 36)}px`,
    });
    const topo = alto + (largo ? 52 : 44) + f + (largo ? 24 : 20);
    const centro = Math.max(0, topo + fh / 2 - H / 2);
    const cresce = largo ? 600 : 500;
    const caixa = um(el, '.filme-caixa');

    return (t: number) => {
      const y = calmo ? 0 : t * H;
      const c = calmo ? 0 : curva((y - centro) / cresce);
      const w = mix(fw, W + (2 * sobra) / escala, c);
      const h = mix(fh, H, c);
      const sobe = Math.min(y, centro);
      poe(texto, 0, -sobe);
      Object.assign(caixa.style, {
        width: `${w}px`,
        height: `${h}px`,
        left: `${(W - w) / 2}px`,
        top: `${topo + fh / 2 - h / 2 - sobe}px`,
        borderRadius: `${mix(14, 0, c)}px`,
      });
    };
  }, []);

  return (
    <Palco className="como filme" telas={1.6} preparar={preparar}>
      <h2 className="filme-texto a">
        <span className="t a filme-antes">O caminho todo em</span>
        <span className="g a">18 segundos.</span>
      </h2>
      <div className="a filme-caixa" data-tema="preto">
        <picture>
          <source media="(min-width: 1100px)" srcSet="/filme/computador.jpg" />
          <img src="/filme/celular.jpg" alt="" loading="lazy" />
        </picture>
      </div>
    </Palco>
  );
}
