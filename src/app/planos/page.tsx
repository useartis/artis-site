import type { Metadata } from 'next';
import { Fecho } from '../../components/Fecho.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { Perguntas } from '../../components/Perguntas.tsx';
import { Planos } from '../../components/Planos.tsx';
import { site } from '../../config/site.ts';
import '../../components/secoes.css';
import { Escolha } from './Escolha.tsx';
import './planos.css';

export const metadata: Metadata = { title: `Planos | ${site.nome}` };

const fora = [
  ['Não calcula imposto.', 'A conta e a escolha continuam com o contador.'],
  ['Não guarda nota fiscal.', 'Documento fiscal fica no sistema que você já usa.'],
  ['Não manda mensagem sozinha.', 'Ela abre a conversa. Quem envia é você.'],
  ['Não decide pelo cliente.', 'Quem não respondeu continua sem resposta.'],
] as const;

export default function PaginaDePlanos() {
  return (
    <>
      <Navbar atual="planos" />
      <main id="conteudo" className="secoes">
        <Escolha />
        <section className="sec w clara">
          <h2 className="h2">Escolha pelo tamanho da carteira.</h2>
          <Planos />
        </section>
        <section className="sec" id="fora" data-tema="preto">
          <h2>O que a Artis não faz.</h2>
          {fora.map(([nao, porque]) => (
            <div className="lh" key={nao}>
              <h3>{nao}</h3>
              <p>{porque}</p>
            </div>
          ))}
        </section>
        <Perguntas />
      </main>
      <Fecho />
    </>
  );
}
