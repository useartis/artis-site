'use client';

import { useCallback } from 'react';
import { cabe, tinta } from '../../lib/medida.ts';
import { lim, mix, vai } from '../../lib/rolagem.ts';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { todos } from './cena.ts';

const REGISTROS = [
  ['Concordo', 'Lia Souza', 'Clínica Sorriso', '17/3/2027', '10:28'],
  ['Quero conversar', 'Sara Lopes', 'Escola Caminho', '16/3/2027', '16:05'],
  ['Não se aplica', 'Ivo Melo', 'Gráfica Ponto', '15/3/2027', '17:31'],
  ['Concordo', 'Caio Moura', 'Bar do Caio', '15/3/2027', '9:14'],
  ['Concordo', 'Tina Rosa', 'Studio Lume', '15/3/2027', '8:50'],
  ['Concordo', 'Léo Pires', 'Café Jacinto', '12/3/2027', '15:22'],
  ['Quero conversar', 'Bruno Teles', 'Ótica Aurora', '12/3/2027', '14:20'],
  ['Concordo', 'Rui Campos', 'Auto Peças Rui', '12/3/2027', '9:41'],
  ['Quero conversar', 'Joana Dias', 'Pet Amora', '11/3/2027', '9:47'],
  ['Concordo', 'Paula Nunes', 'Loja da Paula', '11/3/2027', '8:15'],
] as const;

export function Registros() {
  const largo = useLargo();
  const telas = largo ? 2000 / 900 : 1500 / 844;

  const preparar = useCallback(
    (el: HTMLElement, { largo, W, calmo }: Quadro) => {
      const M = largo ? 32 : 24;
      const aberta = largo ? 474 : 372;
      const fechada = largo ? 76 : 64;
      todos(el, '.gaveta-palavra').forEach((p) => {
        const texto = p.textContent ?? '';
        const f = Math.min(largo ? 300 : 120, cabe(texto, W - 2 * M));
        p.style.fontSize = `${f}px`;
        p.style.marginLeft = `${(-tinta(texto).l * f) / 100}px`;
      });
      return (t: number) => {
        const u = t / telas;
        let s = vai(u, 0.2, 0.42) + vai(u, 0.56, 0.78);
        if (calmo) s = Math.round(s);
        todos(el, '.registro-linha').forEach((linha, i) => {
          const d = i - s;
          const on = lim(1 - Math.abs(d));
          linha.style.height = `${d < 0 ? mix(0, aberta, on) : mix(fechada, aberta, on)}px`;
          linha.toggleAttribute('data-aberta', on > 0.5);
          linha.style.setProperty('--aberta', `${on}`);
        });
      };
    },
    [telas],
  );

  return (
    <Palco className="como registros" telas={telas} preparar={preparar}>
      <div className="grao sangria" />
      <h2 className="so-leitor">Registros de resposta</h2>
      <ul className="a gaveta">
        {REGISTROS.map(([resposta, pessoa, empresa, dia, hora]) => (
          <li key={empresa} className="registro-linha">
            <div className="gaveta-topo">
              <b className="t">{empresa}</b>
              <span className="cinza gaveta-resposta">{resposta}</span>
              <span className="cinza gaveta-data">{largo ? `${dia}, ${hora}` : dia}</span>
            </div>
            <div className="gaveta-folha">
              <p className="g gaveta-palavra" aria-hidden="true">{resposta}</p>
              <div className="gaveta-quem">
                <span className="t">{pessoa}</span>
                <span className="cinza">nome informado, não conferido</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="a legenda registros-legenda">Cada resposta vira um registro.</p>
    </Palco>
  );
}
