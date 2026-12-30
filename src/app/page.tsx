import { Fim } from '../components/Fim.tsx';
import { Abertura } from '../components/home/Abertura.tsx';
import { Cobre } from '../components/home/Cobre.tsx';
import { Faltam } from '../components/home/Faltam.tsx';
import { Movimento } from '../components/home/Movimento.tsx';
import { Registro } from '../components/home/Registro.tsx';
import { Ajuda, Muda } from '../components/home/Secoes.tsx';
import { Navbar } from '../components/Navbar.tsx';
import { Perguntas } from '../components/Perguntas.tsx';
import { Planos } from '../components/Planos.tsx';
import { Rodape } from '../components/Rodape.tsx';
import { site } from '../config/site.ts';
import '../components/secoes.css';
import '../components/home/home.css';

export default function Home() {
  return (
    <>
      <Navbar atual="home" fala="#falar" />
      <main id="conteudo">
        <h1 className="so-leitor">{site.nome}, a resposta de cada cliente do escritório em um lugar</h1>
        <Abertura />
        <Faltam />
        <Cobre />
        <div className="respiro" />
        <Registro />
        <Muda />
        <Ajuda />
        <section className="sec w clara seguida" id="planos">
          <h2 className="h2">
            Dois planos.
            <br />O mesmo produto.
          </h2>
          <Planos fala="#falar" />
        </section>
        <Perguntas />
        <Fim />
      </main>
      <Rodape />
      <Movimento />
    </>
  );
}
