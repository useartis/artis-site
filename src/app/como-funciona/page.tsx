import type { Metadata } from 'next';
import { Fecho } from '../../components/Fecho.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { site } from '../../config/site.ts';
import { Etapas } from './Etapas.tsx';
import { Falta } from './Falta.tsx';
import { Registro } from './Registro.tsx';
import { Toque } from './Toque.tsx';
import './como.css';

export const metadata: Metadata = { title: `Como funciona | ${site.nome}` };

export default function ComoFunciona() {
  return (
    <>
      <Navbar atual="como" />
      <main id="conteudo" data-atras-do-menu>
        <h1 className="so-leitor">Como funciona</h1>
        <Etapas />
        <Toque />
        <Falta />
        <Registro />
      </main>
      <Fecho />
    </>
  );
}
