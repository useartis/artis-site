'use client';

import { useCallback } from 'react';
import { cabe, contexto, familiaDoTitulo, tinta } from '../../lib/medida.ts';
import { lim, mix, vai } from '../../lib/rolagem.ts';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { base, lin, poe, todos, um } from './cena.ts';

type Ficha = { empresa: string; abriu: boolean; quando: string; respondeu?: string };

const FICHAS: Ficha[] = [
  { empresa: 'Bar do Caio', abriu: true, quando: 'Abriu ontem, 8:12', respondeu: 'Caio Moura, agora' },
  { empresa: 'Studio Lume', abriu: false, quando: 'Aviso criado há 7 dias', respondeu: 'Tina Rosa, agora' },
  { empresa: 'Café Jacinto', abriu: true, quando: 'Abriu ontem, 11:05', respondeu: 'Léo Pires, agora' },
  { empresa: 'Oficina do Beto', abriu: false, quando: 'Aviso criado há 7 dias' },
  { empresa: 'Mercado Silva', abriu: false, quando: 'Aviso criado há 7 dias' },
  { empresa: 'Loja Trevo', abriu: true, quando: 'Abriu segunda, 11:05' },
  { empresa: 'Casa das Tintas', abriu: false, quando: 'Aviso criado há 7 dias' },
  { empresa: 'Papelaria Sol', abriu: false, quando: 'Aviso criado há 7 dias' },
  { empresa: 'Salão Íris', abriu: true, quando: 'Abriu segunda, 10:22' },
];

export function Faltam() {
  const largo = useLargo();
  const telas = largo ? 2400 / 900 : 1900 / 844;

  const preparar = useCallback(
    (el: HTMLElement, { largo, W, H, calmo }: Quadro) => {
      const M = largo ? 32 : 24;
      const f = largo ? 772 : cabe('34', 342) * 0.98;
      const topo = largo ? H - 96 - base('34', f) : 118;
      const c = contexto();
      c.font = `600 100px ${familiaDoTitulo()}`;
      const nativo = 'letterSpacing' in c;
      if (nativo) c.letterSpacing = '-5.5px';
      const avanco = ((c.measureText('3').width - (nativo ? 0 : 5.5)) * f) / 100;
      const esquerda = M - (tinta('3').l * f) / 100;
      const tres = um(el, '.tres');
      Object.assign(tres.style, { fontSize: `${f}px`, left: `${esquerda}px`, top: `${topo}px` });
      const troca = um(el, '.troca');
      const recorte = base('3', f);
      Object.assign(troca.style, {
        left: `${esquerda + avanco}px`,
        top: `${topo}px`,
        height: `${f}px`,
        width: `${f * 0.8}px`,
        clipPath: `inset(${recorte - f * 0.77}px -20px ${f - recorte - f * 0.025}px)`,
      });
      const digitos = todos(troca, 'span');
      digitos.forEach((d) => (d.style.fontSize = `${f}px`));
      const x0 = largo ? 848 : 52;
      const y0 = largo ? 112 : 404;
      const passo = largo ? 166 : 116;
      const fichas = todos(el, '.ficha');
      const abrir = um(el, '.ficha-abrir');
      const balao = um(el, '.balao');
      const cursor = el.querySelector<HTMLElement>('.cursor');

      return (t: number) => {
        let u = t / telas;
        if (calmo) u = u < 0.5 ? 0 : 1;
        const p = u * 5;
        const saidas = vai(p, 0.55, 1.15) + vai(p, 1.55, 2.15) + vai(p, 2.55, 3.15);
        const numero = vai(p, 0.6, 1.05) + vai(p, 1.6, 2.05) + vai(p, 2.6, 3.05);
        const fim = vai(p, 3.3, 3.9);
        digitos.forEach((d, i) => (d.style.transform = `translateY(${(i - numero) * 100}%)`));
        fichas.forEach((ficha, i) => {
          const sai = i < 3 ? vai(p, 0.5 + i, 1.1 + i) : 0;
          const marca = i < 3 ? vai(p, 0.2 + i, 0.45 + i) : 0;
          let y = y0 + Math.max(0, i - saidas) * passo;
          let x = x0 + (i % 2 ? (largo ? 56 : 24) : 0);
          if (i > 3) y += fim * (largo ? 172 : 100);
          if (i === 3) x = mix(x, x0 - (largo ? 30 : 16), fim);
          if (i < 3) {
            x += sai * (W - x0 + 120);
            y -= sai * 60;
          }
          ficha.style.visibility = y > H + 40 || sai >= 1 ? 'hidden' : '';
          poe(ficha, x, y, `rotate(${sai * 13}deg) scale(${i === 3 ? 1 + 0.03 * fim : 1})`);
          ficha.toggleAttribute('data-concordou', marca > 0.5);
        });
        const aperto = Math.sin(lin(p, 4.1, 4.3) * Math.PI);
        abrir.style.opacity = `${fim}`;
        abrir.style.transform = `scale(${1 - 0.04 * aperto})`;
        poe(balao, largo ? 430 : 70, largo ? 300 : 618, `scale(${Math.max(0.001, vai(p, 4.25, 4.6))})`);
        if (cursor) {
          const chega = vai(p, 3.6, 4.1);
          poe(cursor, mix(1300, 1120, chega), mix(960, 372, chega), `scale(${1 - 0.15 * aperto})`);
          cursor.style.visibility = lim(chega) > 0 ? '' : 'hidden';
        }
      };
    },
    [telas],
  );

  return (
    <Palco className="como faltam" telas={telas} preparar={preparar}>
      <div className="grao sangria" />
      <h2 className="so-leitor">Faltam 34. Quem responde sai da lista e o número cai para 31.</h2>
      <p className="g a faltam-titulo" aria-hidden="true">Faltam</p>
      <p className="g a tres" aria-hidden="true">3</p>
      <p className="a troca" aria-hidden="true">
        {[4, 3, 2, 1].map((n) => (
          <span key={n} className="g a">{n}</span>
        ))}
      </p>
      {FICHAS.map((x, i) => (
        <div key={x.empresa} className="ficha" style={{ zIndex: 2 + i }} aria-hidden="true">
          <span className={x.abriu ? 'etiqueta antes apagada' : 'etiqueta antes borda'}>{x.abriu ? 'Abriu' : 'Não abriu'}</span>
          <span className="etiqueta depois">Concordo</span>
          <p className="t ficha-empresa">{x.empresa}</p>
          <p className="cinza ficha-quando antes">{x.quando}</p>
          <p className="cinza ficha-quando depois">{x.respondeu}</p>
          {i === 3 && <span className="bt a ficha-abrir">Abrir conversa</span>}
        </div>
      ))}
      <p className="balao">Oi, Beto! Falta só a sua resposta. Consegue ver hoje?</p>
      {largo ? (
        <svg className="a cursor" width="60" height="64" viewBox="0 0 34 36" aria-hidden="true">
          <path d="M5 4l24 11-10.5 4L14 30z" fill="#0a0a0a" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      ) : (
        <div className="a faltam-faixa" />
      )}
      <p className="a legenda faltam-legenda">Cobre só quem falta.{largo && ' A mensagem sai de você.'}</p>
    </Palco>
  );
}
