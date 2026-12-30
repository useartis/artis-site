import { Fecho } from '../components/Fecho.tsx';
import { Cenas } from '../components/home/Cenas.tsx';
import { Ajuda, Muda } from '../components/home/Secoes.tsx';
import { Navbar } from '../components/Navbar.tsx';
import { Perguntas } from '../components/Perguntas.tsx';
import { Planos } from '../components/Planos.tsx';
import '../components/secoes.css';

export default function Home() {
  return (
    <>
      <Navbar atual="home" />
      <main id="conteudo" data-atras-do-menu>
        <Cenas />
        <div className="secoes">
          <Muda />
          <Ajuda />
          <Planos titulo={['Dois planos.', 'O mesmo produto.']} />
          <Perguntas />
        </div>
      </main>
      <Fecho />
    </>
  );
}
