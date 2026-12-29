'use client';

import { useCallback } from 'react';
import { cabe, tinta } from '../../lib/medida.ts';
import { lim, mix, vai } from '../../lib/rolagem.ts';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { TelaDoCliente } from '../Fone.tsx';
import { base, lin, poe, todos, um } from './cena.ts';
import { lia } from './lia.tsx';

export function UmToque() {
  const largo = useLargo();
  const telas = largo ? 2600 / 900 : 2000 / 844;

  const preparar = useCallback(
    (el: HTMLElement, { largo, W, H, calmo }: Quadro) => {
      const M = largo ? 32 : 24;
      const a = tinta('Um');
      const b = tinta('toque.');
      const f = largo ? ((1376 - 440) / (a.r - a.l + (b.r - b.l))) * 100 : cabe('Um toque.', 342);
      const topo = largo ? H / 2 - base('Um', f) + f * 0.33 : 84;
      const um1 = um(el, '.um1');
      const um2 = um(el, '.um2');
      um1.textContent = largo ? 'Um' : 'Um toque.';
      for (const p of [um1, um2]) {
        p.style.fontSize = `${f}px`;
        p.style.top = `${topo}px`;
      }
      um1.style.left = `${M - (a.l * f) / 100}px`;
      um2.style.left = `${1408 - (b.r * f) / 100}px`;
      if (!largo) um(el, '.um-legenda').style.top = `${84 + f * 1.08 + 14}px`;
      const fone = um(el, '.um-fone');
      const botao = um(fone, '.rp.principal');
      const registro = um(el, '.um-registro');
      const registrado = um(registro, 'div');
      const toque = um(el, '.um-toque-dedo');
      const meioDoBotao = 11 + botao.offsetTop + botao.offsetHeight / 2;

      return (t: number) => {
        let u = t / telas;
        if (calmo) u = u < 0.5 ? 0 : 0.67;
        const z = calmo ? 0 : vai(u, 0.1, 0.4) * (1 - vai(u, 0.68, 0.92));
        const escala = mix(0.9, largo ? 3.1 : 1.12, z);
        const x = mix(largo ? M + ((a.r - a.l) * f) / 100 + 220 : W / 2, W / 2, z);
        const cy = mix(406, meioDoBotao + botao.offsetHeight + 8, z);
        const y = mix(largo ? H / 2 + 34 : 660, H / 2 + (largo ? 30 : 0), z);
        poe(fone, x - 196 * escala, y - cy * escala, `scale(${escala})`);
        const fora = z * (largo ? 900 : 500);
        poe(um1, largo ? -fora : 0, largo ? 0 : -fora);
        poe(um2, fora, 0);
        todos(el, '.um-legenda').forEach((p) => (p.style.opacity = `${1 - lim(z * 5)}`));
        const aperto = Math.sin(lin(u, 0.52, 0.57) * Math.PI);
        botao.style.transform = `scale(${1 - 0.05 * aperto})`;
        const v = vai(u, 0.58, 0.67);
        registrado.style.transform = `translateY(${(1 - v) * 101}%)`;
        registro.style.visibility = v > 0 ? 'visible' : 'hidden';
        const chega = vai(u, 0.38, 0.5);
        const by = y + (meioDoBotao - cy) * escala;
        poe(toque, mix(W * 0.86, W * 0.62, chega), mix(H * 1.15, by, chega), `scale(${1 - 0.2 * aperto})`);
        toque.style.opacity = `${calmo || u < 0.38 ? 0 : 1 - lin(u, 0.57, 0.62)}`;
      };
    },
    [telas],
  );

  return (
    <Palco className="como um-toque" telas={telas} preparar={preparar}>
      <div className="grao sangria" />
      <h2 className="so-leitor">Um toque.</h2>
      <p className="g a um1" aria-hidden="true">Um</p>
      <div className="a um-fone" aria-hidden="true">
        <div className="fone">
          <TelaDoCliente cliente={lia} moldura />
          <div className="um-registro">
            <div>
              <TelaDoCliente cliente={lia} resposta="c" moldura />
            </div>
          </div>
        </div>
      </div>
      <p className="g a um2" aria-hidden="true">toque.</p>
      <div className="a um-toque-dedo" aria-hidden="true">
        <div className="toque" />
      </div>
      <p className="a legenda um-legenda">
        Seu cliente abre {largo && <br />}e responde. {!largo && <br />}Sem senha {largo && <br />}e sem aplicativo.
      </p>
    </Palco>
  );
}
