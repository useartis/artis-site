import type { ReactNode } from 'react';
import { Fecho } from './Fecho.tsx';
import { Navbar } from './Navbar.tsx';

export function PaginaDeTexto({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="conteudo" className="texto" data-atras-do-menu>
        <h1 className="t">{titulo}</h1>
        {children}
      </main>
      <Fecho />
    </>
  );
}
