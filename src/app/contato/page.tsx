import type { Metadata } from 'next';
import { Fim } from '../../components/Fim.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { Rodape } from '../../components/Rodape.tsx';
import { site } from '../../config/site.ts';
import '../../components/secoes.css';

export const metadata: Metadata = { title: `Falar do meu escritório | ${site.nome}` };

export default function Contato() {
  return (
    <>
      <Navbar fala="#falar" />
      <main id="conteudo">
        <Fim aberto />
      </main>
      <Rodape />
    </>
  );
}
