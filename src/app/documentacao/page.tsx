import type { Metadata } from 'next';
import { Indice } from '../../components/docs/Indice.tsx';
import { Fecho } from '../../components/Fecho.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { liberado } from '../../config/publicacao.ts';
import { site } from '../../config/site.ts';
import './docs.css';

export const metadata: Metadata = { title: `Documentação, ${site.nome}` };

export default function Documentacao() {
  return (
    <>
      <Navbar atual="docs" />
      <main id="conteudo" data-atras-do-menu>
        <Indice ia={liberado.ia} />
      </main>
      <Fecho />
    </>
  );
}
