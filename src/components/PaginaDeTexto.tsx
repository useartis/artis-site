import type { ReactNode } from 'react';
import { Navbar } from './Navbar.tsx';
import { Rodape } from './Rodape.tsx';

export function PaginaDeTexto({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <>
      <Navbar pagina="texto" />
      <main id="conteudo" className="texto" data-atras-do-menu>
        <h1 className="titulo">{titulo}</h1>
        {children}
      </main>
      <div className="texto-rodape" data-atras-do-menu>
        <Rodape />
      </div>
    </>
  );
}
