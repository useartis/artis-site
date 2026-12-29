'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { grupos } from '../../lib/documentacao.ts';
import { Baixo } from './icones.tsx';

export const partes = [
  ['faz', 'O que dá para fazer'],
  ['antes', 'Antes de começar'],
  ['claude', 'Conectar no Claude'],
  ['gpt', 'Conectar no ChatGPT'],
  ['outra', 'Outra IA'],
  ['nao', 'O que ela não faz'],
  ['dados', 'Seus dados'],
  ['erro', 'Não funcionou?'],
  ['dev', 'Para quem programa'],
] as const;

function Assuntos({ parte, aoIr }: { parte: string; aoIr?: () => void }) {
  return (
    <ul>
      {grupos.flatMap((g) => g.assuntos).map((a) => (
        <li key={a.titulo}>
          {a.pagina === 'ia' ? (
            <>
              <span className="as atual" aria-current="page">{a.titulo}</span>
              <ul className="su">
                {partes.map(([id, nome]) => (
                  <li key={id}>
                    <a href={`#${id}`} aria-current={parte === id ? 'location' : undefined} onClick={aoIr}>
                      {nome}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <span className="as">
              {a.titulo}
              <em>Em breve</em>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Menu() {
  const [parte, setParte] = useState('');
  const folha = useRef<HTMLDialogElement>(null);
  const fechar = () => folha.current?.close();

  useEffect(() => {
    const olhar = () => {
      const passou = partes.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < 200);
      setParte(passou.at(-1)?.[0] ?? '');
    };
    olhar();
    window.addEventListener('scroll', olhar, { passive: true });
    return () => window.removeEventListener('scroll', olhar);
  }, []);

  return (
    <>
      <nav className="lado" aria-label="Documentação">
        <Link href="/documentacao" className="todos">Todos os assuntos</Link>
        <Assuntos parte={parte} />
      </nav>
      <button type="button" className="abre-assuntos" aria-haspopup="dialog" onClick={() => folha.current?.showModal()}>
        Assuntos
        <Baixo />
      </button>
      <dialog ref={folha} className="folha" aria-label="Assuntos">
        <div className="folha-topo">
          <Link href="/documentacao" className="b">Documentação</Link>
          <button type="button" className="bt" onClick={fechar}>Fechar</button>
        </div>
        <Assuntos parte={parte} aoIr={fechar} />
      </dialog>
    </>
  );
}
