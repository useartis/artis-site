'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cabe, fontesProntas, tinta } from '../../lib/medida.ts';
import { filtrar, hrefDaIa } from '../../lib/documentacao.ts';
import { Lupa } from './icones.tsx';

export function Indice({ ia }: { ia: boolean }) {
  const [busca, setBusca] = useState('');
  const titulo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let vivo = true;
    const mede = () => {
      const h = titulo.current;
      if (!vivo || !h?.parentElement) return;
      const estilo = getComputedStyle(h.parentElement);
      const largura = h.parentElement.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
      const f = cabe('Documentação', largura);
      h.style.fontSize = `${f}px`;
      h.style.marginLeft = `${(-tinta('Documentação').l * f) / 100}px`;
    };
    fontesProntas().then(mede);
    window.addEventListener('resize', mede);
    return () => {
      vivo = false;
      window.removeEventListener('resize', mede);
    };
  }, []);

  const achados = filtrar(busca);

  return (
    <div className="indice">
      <h1 ref={titulo} className="indice-titulo">Documentação</h1>
      <div className="busca">
        <Lupa />
        <input
          type="search"
          aria-label="Buscar um assunto"
          placeholder="Buscar um assunto"
          maxLength={60}
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>
      <div role="status">
        {achados.length === 0 && (
          <div className="sem-resultado">
            <p className="b">Nada sobre “{busca.trim()}”.</p>
            <p>Tente outra palavra ou apague a busca para ver todos os assuntos.</p>
          </div>
        )}
      </div>
      {achados.map((grupo) => (
        <section key={grupo.nome} className="grupo">
          <h2>{grupo.nome}</h2>
          <ul>
            {grupo.assuntos.map((a) => {
              const corpo = (
                <>
                  <span className="b">{a.titulo}</span>
                  <span>{a.resumo}</span>
                </>
              );
              return (
                <li key={a.titulo}>
                  {a.pagina === 'ia' && ia ? (
                    <Link href={hrefDaIa} className="assunto">
                      {corpo}
                    </Link>
                  ) : (
                    <div className="assunto">
                      {corpo}
                      <em>Em breve</em>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
