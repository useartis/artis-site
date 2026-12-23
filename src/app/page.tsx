import { Abertura } from '../components/cenas/Abertura.tsx';
import { Carteira } from '../components/cenas/Carteira.tsx';
import { Cobranca } from '../components/cenas/Cobranca.tsx';
import { Historico } from '../components/cenas/Historico.tsx';
import { Ia } from '../components/cenas/Ia.tsx';
import { Numeros } from '../components/cenas/Numeros.tsx';
import { Painel } from '../components/cenas/Painel.tsx';
import { Resposta } from '../components/cenas/Resposta.tsx';
import { Formulario } from '../components/Formulario.tsx';
import { Navbar } from '../components/Navbar.tsx';
import { Rodape } from '../components/Rodape.tsx';
import { site } from '../config/site.ts';

export default function Home() {
  return (
    <>
      <Navbar pagina="home" />
      <main id="conteudo" data-atras-do-menu>
        <Abertura />
        <Carteira />
        <Numeros />
        <Painel />
        <Cobranca />
        <Resposta />
        <Historico />
        <Ia />
        <section className="cena conversa" id="conversa" data-tema="preto">
          <Formulario nome={site.nome} telefone={site.telefone} />
          <Rodape />
        </section>
      </main>
    </>
  );
}
