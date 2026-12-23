import { Abertura } from '../components/cenas/Abertura.tsx';
import { Carteira } from '../components/cenas/Carteira.tsx';
import { Cobranca } from '../components/cenas/Cobranca.tsx';
import { Historico } from '../components/cenas/Historico.tsx';
import { Ia } from '../components/cenas/Ia.tsx';
import { Numeros } from '../components/cenas/Numeros.tsx';
import { Painel } from '../components/cenas/Painel.tsx';
import { Resposta } from '../components/cenas/Resposta.tsx';
import { Folhas } from '../components/Folhas.tsx';
import { Formulario } from '../components/Formulario.tsx';
import { Navbar } from '../components/Navbar.tsx';
import { Rodape } from '../components/Rodape.tsx';
import { site } from '../config/site.ts';

export default function Home() {
  return (
    <>
      <Navbar pagina="home" />
      <Folhas />
      <main id="conteudo" data-atras-do-menu>
        <span id="abertura" />
        <Abertura />
        <span id="carteira" />
        <Carteira />
        <span id="numeros" />
        <Numeros />
        <span id="painel" />
        <Painel />
        <span id="cobranca" />
        <Cobranca />
        <span id="resposta" />
        <Resposta />
        <span id="historico" />
        <Historico />
        <span id="ia" />
        <Ia />
        <span id="conversa" />
        <section className="cena conversa" data-cena="conversa" data-tema="preto">
          <Formulario nome={site.nome} telefone={site.telefone} />
          <Rodape />
        </section>
      </main>
    </>
  );
}
