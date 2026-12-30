import type { ReactNode } from 'react';
import { Navbar } from './Navbar.tsx';
import { Rodape } from './Rodape.tsx';
import './paginas.css';

export function PaginaDeTexto({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="conteudo">
        <section className="topo centro w">
          <h1 className="h1">{titulo}</h1>
        </section>
        <div className="lei w">
          <div />
          <div className="tx">{children}</div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
