import type { Metadata } from 'next';
import { Fecho } from '../../components/Fecho.tsx';
import { Formulario } from '../../components/Formulario.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { site } from '../../config/site.ts';
import { texto } from '../../lib/pendencias.ts';
import './contato.css';

export const metadata: Metadata = { title: `Falar do meu escritório | ${site.nome}` };

export default function Contato() {
  return (
    <>
      <Navbar />
      <main id="conteudo" className="contato" data-atras-do-menu>
        <Formulario nome={site.nome} email={texto(site.email)} />
      </main>
      <Fecho />
    </>
  );
}
