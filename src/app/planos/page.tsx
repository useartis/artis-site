import type { Metadata } from 'next';
import { Fim } from '../../components/Fim.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { Perguntas } from '../../components/Perguntas.tsx';
import { Planos } from '../../components/Planos.tsx';
import { Rodape } from '../../components/Rodape.tsx';
import { precos } from '../../config/planos.ts';
import { site } from '../../config/site.ts';
import '../../components/paginas.css';
import '../../components/secoes.css';

export const metadata: Metadata = { title: `Planos | ${site.nome}` };

const fora = [
  ['Não calcula imposto', 'A conta e a escolha continuam com o contador.'],
  ['Não guarda nota fiscal', 'Documento fiscal fica no sistema que você já usa.'],
  ['Não manda mensagem sozinha', 'Ela abre a conversa. Quem envia é você.'],
  ['Não decide pelo cliente', 'Quem não respondeu continua sem resposta.'],
] as const;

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
        <section className="sec g1">
          <div className="w">
            <h2 className="h2">O que a Artis não faz</h2>
            <div className="nf">
              {fora.map(([nao, porque]) => (
                <div key={nao}>
                  <svg className="ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
                    <path d="m4 4 8 8M12 4l-8 8" />
                  </svg>
                  <h3>{nao}</h3>
                  <p>{porque}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Perguntas />
        <Fim />
      </main>
      <Rodape />
    </>
  );
}
