import type { Metadata } from 'next';
import { Faltam } from '../../components/como/Faltam.tsx';
import { Filme } from '../../components/como/Filme.tsx';
import { Lista } from '../../components/como/Lista.tsx';
import { Registros } from '../../components/como/Registros.tsx';
import { UmToque } from '../../components/como/UmToque.tsx';
import { Fecho } from '../../components/Fecho.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { site } from '../../config/site.ts';
import { liberado } from '../../config/publicacao.ts';
import './como.css';

export const metadata: Metadata = { title: `Como funciona, ${site.nome}` };

export default function ComoFunciona() {
  return (
    <>
      <Navbar atual="como" />
      <main id="conteudo" data-atras-do-menu>
        <h1 className="so-leitor">Como funciona</h1>
        <Lista />
        <UmToque />
        <Faltam />
        <Registros />
        {liberado.filme && <Filme />}
      </main>
      <Fecho />
    </>
  );
}
