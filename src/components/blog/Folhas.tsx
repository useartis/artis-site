'use client';

import { useCallback } from 'react';
import { cabe, tinta } from '../../lib/medida.ts';
import { lim, mix, vai } from '../../lib/rolagem.ts';
import { textosDoBlog } from '../../lib/blog.ts';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { poe, todos, um } from '../como/cena.ts';

export function Folhas() {
  const largo = useLargo();
  const telas = largo ? 2600 / 900 : 2000 / 844;

  const preparar = useCallback(
    (el: HTMLElement, { largo, H, calmo }: Quadro) => {
      const M = largo ? 32 : 24;
      const palavra = um(el, '.blog-palavra');
      const f = cabe('Blog.', largo ? 1376 : 342);
      Object.assign(palavra.style, { fontSize: `${f}px`, left: `${M - (tinta('Blog.').l * f) / 100}px` });
      todos(el, '.blog-destaque').forEach((p) => {
        p.style.fontSize = `${Math.min(largo ? 150 : 92, cabe(p.textContent ?? '', largo ? 428 : 290))}px`;
      });
      const altura = largo ? 640 : 396;
      return (t: number) => {
        let u = t / telas;
        let s = vai(u, 0.42, 0.56) + vai(u, 0.7, 0.84);
        if (calmo) {
          u = u < 0.3 ? 0 : Math.max(u, 0.36);
          s = Math.round(s);
        }
        const sobe = calmo ? (u ? 1 : 0) : vai(u, 0.04, 0.3);
        poe(palavra, 0, -sobe * H * 0.95);
        um(el, '.blog-chamada').style.opacity = `${1 - lim(sobe * 4)}`;
        um(el, '.blog-nota').style.opacity = `${lim(sobe * 4 - 3)}`;
        poe(um(el, '.blog-janela'), largo ? 892 : 24, largo ? mix(560, 130, sobe) : mix(356, 418, sobe));
        todos(el, '.blog-folha').forEach((folha, i) => poe(folha, 0, (i - s) * altura));
        todos(el, '.blog-titulo').forEach((titulo, i) => {
          const chega = calmo ? (u ? 1 : 0) : vai(u, 0.1 + i * 0.03, 0.3 + i * 0.03);
          const cinza = Math.round(mix(166, 10, lim(1 - Math.abs(i - s) * 1.6)));
          poe(titulo, 0, (1 - chega) * H);
          titulo.style.color = `rgb(${cinza}, ${cinza}, ${cinza})`;
        });
      };
    },
    [telas],
  );

  return (
    <Palco className="blog" telas={telas} preparar={preparar}>
      <div className="grao sangria" />
      <h1 className="g blog-palavra">Blog.</h1>
      {textosDoBlog.map((x, i) => (
        <h2 key={x.titulo} className="g blog-titulo" style={{ '--n': i } as React.CSSProperties}>
          {x.titulo}
        </h2>
      ))}
      <div className="blog-janela">
        {textosDoBlog.map((x) => (
          <article key={x.titulo} className="blog-folha">
            <p className="blog-assunto">{x.assunto}</p>
            <p className="t blog-destaque">{x.destaque}</p>
            <p className="blog-resumo">{x.resumo}</p>
          </article>
        ))}
      </div>
      <p className="blog-chamada">
        Textos curtos para
        <br />o seu escritório.
      </p>
      <p className="blog-nota">Textos de exemplo</p>
    </Palco>
  );
}
