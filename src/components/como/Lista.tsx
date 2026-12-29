'use client';

import { useCallback } from 'react';
import { cabe } from '../../lib/medida.ts';
import { lim, vai } from '../../lib/rolagem.ts';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { TelaDoCliente } from '../Fone.tsx';
import { poe, todos } from './cena.ts';
import { lia } from './lia.tsx';

const PASSOS = [
  ['Recomenda', 'Você diz o que é melhor para cada cliente.'],
  ['Responde', 'O cliente abre a página e toca na resposta.'],
  ['Cobra', 'Você vê na hora quem ainda falta.'],
  ['Registra', 'Cada resposta fica guardada, com nome e horário.'],
] as const;

export function Lista() {
  const largo = useLargo();
  const telas = largo ? 2400 / 900 : 2000 / 844;
  const k = largo ? [1, 1, 1, 1] : [0.56, 0.62, 0.58, 0.56];
  const px = (i: number, n: number) => (k[i] ?? 1) * n;
  const corpo = (i: number, n: number, minimo = 15.2) => Math.max(minimo, px(i, n));

  const preparar = useCallback(
    (el: HTMLElement, { largo, calmo }: Quadro) => {
      const M = largo ? 32 : 24;
      const fp = cabe('Recomenda', largo ? 790 : 340);
      todos(el, '.lista-palavras').forEach((coluna) =>
        todos(coluna, 'p').forEach((p, i) => {
          p.style.fontSize = `${fp}px`;
          p.style.left = `${M - (largo ? 5 : 1)}px`;
          p.style.top = `${(largo ? 104 : 82) + i * (largo ? 158 : 70)}px`;
        }),
      );
      const altura = largo ? 768 : 364;
      const onde = largo
        ? [[20, 60], [50, 56], [0, 190], [-10, 90]]
        : [[31, -30], [26, 24], [0, 44], [14, 8]];
      return (t: number) => {
        const p = (t / telas) * 4;
        let s = vai(p, 0.8, 1.2) + vai(p, 1.8, 2.2) + vai(p, 2.8, 3.2);
        if (calmo) s = Math.round(s);
        todos(el, '.lista-peca').forEach((peca, i) => {
          const d = i - s;
          peca.style.visibility = Math.abs(d) < 1 ? '' : 'hidden';
          poe(peca, onde[i]?.[0] ?? 0, (onde[i]?.[1] ?? 0) + d * (altura + 20));
        });
        todos(el, '.lista-acesa p').forEach((x, i) => (x.style.opacity = `${lim(1 - Math.abs(i - s) * 2)}`));
        todos(el, '.lista-legenda').forEach((x, i) => (x.style.opacity = `${lim(1 - Math.abs(i - s) * 3)}`));
      };
    },
    [telas],
  );

  return (
    <Palco className="como lista" telas={telas} preparar={preparar}>
      <div className="grao sangria" />
      <div className="lista-palavras" aria-hidden="true">
        {PASSOS.map(([palavra]) => (
          <p key={palavra} className="g a">
            {palavra}
          </p>
        ))}
      </div>
      <div className="janela lista-janela" aria-hidden="true">
        <div className="a lista-peca">
          <div className="peca" style={{ width: px(0, 500), height: px(0, 590), padding: px(0, 44) }}>
            <p className="forte" style={{ fontSize: corpo(0, 24, 15), marginTop: px(0, 170) }}>Maurício recomenda</p>
            <p className="t" style={{ fontSize: px(0, 104), letterSpacing: '-.05em', lineHeight: 0.98, marginTop: px(0, 18) }}>
              Regime
              <br />
              regular
            </p>
            <p className="cinza" style={{ fontSize: corpo(0, 24), marginTop: px(0, 34) }}>Clínica Sorriso</p>
            <p style={{ fontSize: corpo(0, 24), marginTop: px(0, 4) }}>a partir de julho</p>
          </div>
        </div>
        <div className="a lista-peca">
          <div style={{ transformOrigin: '0 0', transform: `scale(${px(1, 1.12)})` }}>
            <div className="fone">
              <TelaDoCliente cliente={lia} moldura />
            </div>
          </div>
        </div>
        <div className="a lista-peca">
          <div className="peca" style={{ width: px(2, 560), height: px(2, 440), padding: px(2, 36) }}>
            <span className="etiqueta borda" style={{ height: px(2, 38), fontSize: corpo(2, 18, 15), padding: `0 ${px(2, 16)}px` }}>
              Não abriu
            </span>
            <p className="t" style={{ fontSize: px(2, 66), letterSpacing: '-.045em', marginTop: px(2, 56), whiteSpace: 'nowrap' }}>
              Oficina do Beto
            </p>
            <p className="cinza" style={{ fontSize: corpo(2, 22), marginTop: px(2, 8) }}>Aviso criado há 7 dias</p>
            <span className="bt a" style={{ left: px(2, 36), right: px(2, 36), bottom: px(2, 36), height: px(2, 76), fontSize: corpo(2, 24) }}>
              Abrir conversa
            </span>
          </div>
        </div>
        <div className="a lista-peca">
          <div className="peca" style={{ width: px(3, 560), height: px(3, 600), padding: px(3, 44) }}>
            <span className="selo" style={{ width: px(3, 56), height: px(3, 56), fontSize: px(3, 37), borderRadius: px(3, 12) }}>A</span>
            <p className="t" style={{ fontSize: px(3, 106), letterSpacing: '-.055em', margin: `${px(3, 96)}px 0 ${px(3, 44)}px ${px(3, -4)}px` }}>
              Concordo
            </p>
            {[
              ['Lia Souza', 'nome informado'],
              ['Clínica Sorriso', '17/3/2027, 10:28'],
            ].map(([quem, nota]) => (
              <div key={quem} className="linha-registro" style={{ padding: `${px(3, 14)}px 0 ${px(3, 20)}px` }}>
                <span className="t" style={{ fontSize: px(3, 30) }}>{quem}</span>
                <span className="cinza" style={{ fontSize: corpo(3, 19, 15) }}>{nota}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="lista-palavras lista-acesa" aria-hidden="true">
        {PASSOS.map(([palavra]) => (
          <p key={palavra} className="g a">
            {palavra}
          </p>
        ))}
      </div>
      <h2 className="so-leitor">Recomenda, responde, cobra e registra</h2>
      {PASSOS.map(([palavra, legenda]) => (
        <p key={palavra} className="a legenda lista-legenda">
          <span className="so-leitor">{palavra}: </span>
          {legenda}
        </p>
      ))}
    </Palco>
  );
}
