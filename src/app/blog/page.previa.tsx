import type { Metadata } from 'next';
import { Folhas } from '../../components/blog/Folhas.tsx';
import { Fecho } from '../../components/Fecho.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { site } from '../../config/site.ts';
import './blog.css';

export const metadata: Metadata = { title: `Blog, ${site.nome}` };

export default function Blog() {
  return (
    <>
      <Navbar atual="blog" />
      <main id="conteudo" data-atras-do-menu>
        <Folhas />
      </main>
      <Fecho />
    </>
  );
}
