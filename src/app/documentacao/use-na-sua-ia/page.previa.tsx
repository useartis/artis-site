import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Menu } from '../../../components/docs/Menu.tsx';
import { Ia } from '../../../components/docs/Ia.tsx';
import { Fecho } from '../../../components/Fecho.tsx';
import { Navbar } from '../../../components/Navbar.tsx';
import { site } from '../../../config/site.ts';
import '../docs.css';

const mono = localFont({ src: '../../../fonts/jetbrains-mono.ttf', variable: '--mono', display: 'swap' });

export const metadata: Metadata = { title: `Use a Artis na sua IA, ${site.nome}` };

export default function UseNaSuaIa() {
  return (
    <>
      <Navbar atual="docs" />
      <main id="conteudo" data-atras-do-menu className={`ia ${mono.variable}`}>
        <Menu />
        <Ia />
      </main>
      <Fecho />
    </>
  );
}
