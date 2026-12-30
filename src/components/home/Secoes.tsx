import { NaoAbriu } from '../icones.tsx';
import { GraficoDono } from './GraficoDono.tsx';

const muda = [
  ['Avisar', 'Uma mensagem escrita para cada cliente.', 'Um aviso vira uma página para cada cliente.'],
  ['Explicar', 'A mesma explicação, de novo, por telefone.', 'A sua recomendação chega por escrito.'],
  ['Saber quem falta', 'Uma planilha à parte, conferida conversa por conversa.', 'A mesa mostra só quem ainda falta.'],
  ['Cobrar', 'Lembrar de cabeça quem ficou de responder.', 'Um botão abre a conversa. Quem envia é você.'],
  ['Guardar', 'Procurar o “pode ser” no meio das mensagens.', 'Nome, data e resposta no mesmo registro.'],
] as const;

export function Muda() {
  return (
    <section className="sec w" id="muda">
      <h2 className="h2">O que muda</h2>
      <div className="mu">
        <div className="fu" />
        <div className="cb">
          <span />
          <span>Uma rotina comum</span>
          <span>Com a Artis</span>
        </div>
        {muda.map(([acao, antes, depois]) => (
          <div className="l" data-vi key={acao}>
            <h3>{acao}</h3>
            <div className="an" data-r="Uma rotina comum">
              {antes}
            </div>
            <div className="de" data-r="Com a Artis">
              <span>{depois}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const ajuda = [
  {
    quem: 'Dono',
    linhas: ['Vê a carteira inteira em uma tela', 'Sabe quem quer conversar antes de decidir', 'Guarda a resposta de cada cliente'],
    peca: <GraficoDono />,
  },
  {
    quem: 'Equipe',
    linhas: ['Cobra só quem não respondeu', 'Vê os clientes que são de cada um', 'Marca o que já foi feito na Receita'],
    peca: (
      <>
        <span className="st">
          <NaoAbriu />
          Não abriu
        </span>
        <h4 className="depois">Oficina do Beto</h4>
        <small>Aviso há 7 dias, com Paula</small>
        <p>Oi, Beto! Falta só a sua resposta. Consegue ver hoje?</p>
        <span className="bt">Abrir no WhatsApp</span>
      </>
    ),
  },
  {
    quem: 'Cliente',
    linhas: ['Lê a recomendação no celular', 'Responde com um toque, sem criar senha', 'Fica com o registro da resposta'],
    peca: (
      <>
        <small>Maurício Alves recomenda</small>
        <h4 className="antes">Continuar no DAS</h4>
        <span className="bt">Concordo</span>
        <span className="bt cl">Quero conversar</span>
        <span className="bt cl">Não se aplica</span>
      </>
    ),
  },
];

export function Ajuda() {
  return (
    <section className="sec w clara seguida" id="ajuda">
      <h2 className="h2">Ajuda quem decide, quem cobra e quem responde</h2>
      <div className="tres">
        {ajuda.map((a) => (
          <article className="tr" data-vi key={a.quem}>
            <h3>{a.quem}</h3>
            <ul>
              {a.linhas.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <div className="pc">
              <div>{a.peca}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
