import type { Metadata } from 'next';
import { Tela } from '../../components/Tela.tsx';
import { Fim } from '../../components/Fim.tsx';
import { NaoAbriu } from '../../components/icones.tsx';
import { NaoFaz } from '../../components/NaoFaz.tsx';
import { Navbar } from '../../components/Navbar.tsx';
import { Rodape } from '../../components/Rodape.tsx';
import { site } from '../../config/site.ts';
import '../../components/paginas.css';
import '../../components/secoes.css';

export const metadata: Metadata = { title: `Como funciona | ${site.nome}` };

const passos = [
  {
    titulo: 'Recomendar',
    texto: 'Você escreve dois textos: um para quem continua como está e outro para quem deve mudar. A Artis gera um link para cada cliente.',
    peca: (
      <div className="cx">
        <b>Novo aviso</b>
        <span className="rot">Para quem continua no DAS</span>
        <div className="en s">Quase tudo é venda para o consumidor final.</div>
        <span className="rot">Para quem deve mudar</span>
        <div className="en s">A maior parte das vendas é para outras empresas.</div>
        <span className="bt">Gerar os links</span>
      </div>
    ),
  },
  {
    titulo: 'Responder',
    texto: 'O cliente abre a página no celular, sem senha e sem aplicativo, informa o nome e toca em uma resposta.',
    peca: (
      <div className="cel2">
        <Tela nome="nina" alt="Página da Floricultura Nina com as três respostas: Concordo, Quero conversar e Não se aplica" loading="lazy" />
      </div>
    ),
  },
  {
    titulo: 'Cobrar',
    texto: 'A mesa mostra quem ainda falta. Um botão abre a conversa no WhatsApp e quem envia é você.',
    peca: (
      <div className="cx">
        <span className="st">
          <NaoAbriu />
          Não abriu
        </span>
        <h3>Oficina do Beto</h3>
        <p>Oi, Beto! Falta só a sua resposta. Consegue ver hoje?</p>
        <span className="bt">Abrir no WhatsApp</span>
      </div>
    ),
  },
  {
    titulo: 'Registrar',
    texto: 'Cada resposta fica guardada com o nome, a data, o que o cliente tocou e quem recomendou.',
    peca: (
      <div className="cx">
        <span className="cz">Registro da resposta</span>
        <h3 className="grande">Concordo</h3>
        <dl>
          <dt>Respondeu</dt>
          <dd>Nina Prado</dd>
          <dt>Empresa</dt>
          <dd>Floricultura Nina</dd>
          <dt>Quando</dt>
          <dd className="tn">17/3/2027, 10:32</dd>
          <dt>Recomendou</dt>
          <dd>Maurício Alves</dd>
        </dl>
      </div>
    ),
  },
];

export default function ComoFunciona() {
  return (
    <>
      <Navbar atual="como" fala="#falar" />
      <main id="conteudo">
        <section className="topo w">
          <h1 className="h1">Como funciona</h1>
          <p className="ap">Da sua recomendação até a resposta guardada, em quatro passos.</p>
        </section>
        <section className="pas w">
          <ol>
            {passos.map((p, i) => (
              <li key={p.titulo}>
                <a href={`#passo-${i + 1}`} className={i ? undefined : 'on'}>
                  <span className="mo">{i + 1}</span>
                  <span>
                    <h2>{p.titulo}</h2>
                    <div>
                      <p>{p.texto}</p>
                    </div>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className="pcs">
            {passos.map((p, i) => (
              <article id={`passo-${i + 1}`} key={p.titulo}>
                <div className="tit">
                  <span className="mo">{i + 1}</span>
                  <h2>{p.titulo}</h2>
                  <p>{p.texto}</p>
                </div>
                <div className="pal2">{p.peca}</div>
              </article>
            ))}
          </div>
        </section>
        <NaoFaz />
        <Fim />
      </main>
      <Rodape />
    </>
  );
}
