import { precos } from '../config/planos.ts';

const perguntas = [
  ['A Artis escolhe o regime?', 'Não. A recomendação é sua. A Artis leva essa recomendação ao cliente e guarda a resposta.'],
  ['Ela manda mensagem sozinha?', 'Não. A Artis abre a conversa e quem envia é você.'],
  ['O cliente precisa criar senha?', 'Não. Ele abre o link no celular, informa o nome e responde.'],
  ['E se o cliente não responder?', 'Ele continua na sua mesa. Silêncio nunca vira “Concordo”.'],
  ['Preciso trocar o sistema contábil?', 'Não. A Artis não calcula imposto nem guarda nota fiscal. Ela cuida da recomendação e da resposta.'],
  ['Pago por pessoa da equipe?', precos.porPessoa],
] as const;

export function Perguntas() {
  return (
    <section className="sec" id="perguntas">
      <h2>Perguntas.</h2>
      <div>
        {perguntas.map(([pergunta, resposta], i) => (
          <details name="pergunta" key={pergunta} open={i === 0}>
            <summary>
              {pergunta}
              <i aria-hidden="true" />
            </summary>
            <p>{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
