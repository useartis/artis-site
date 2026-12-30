import type { Metadata } from 'next';
import { Fim } from '../../components/Fim.tsx';
import { NaoFaz } from '../../components/NaoFaz.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { Perguntas } from '../../components/Perguntas.tsx';
import { Planos } from '../../components/Planos.tsx';
import { Rodape } from '../../components/Rodape.tsx';
import { precos } from '../../config/planos.ts';
import { site } from '../../config/site.ts';
import '../../components/paginas.css';
import '../../components/secoes.css';

export const metadata: Metadata = { title: `Planos | ${site.nome}` };

const maior = Math.max(...precos.planos.map((p) => p.ate));

export default function PaginaDePlanos() {
  return (
    <>
      <Navbar atual="planos" fala="#falar" />
      <main id="conteudo">
        <section className="topo w">
          <h1 className="h1">Escolha pelo tamanho da carteira</h1>
          <div className="reg">
            <label htmlFor="emp">Quantas empresas o seu escritório atende?</label>
            <div>
              <input type="range" id="emp" min={1} max={maior} defaultValue={120} />
              <output id="empn" htmlFor="emp">
                120
              </output>
            </div>
          </div>
          <Planos fala="#falar" />
        </section>
        <div className="respiro" />
        <NaoFaz />
        <Perguntas />
        <Fim />
      </main>
      <Rodape />
    </>
  );
}
