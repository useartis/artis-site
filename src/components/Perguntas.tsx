import { precos } from '../config/planos.ts';
import { Seta } from './icones.tsx';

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
    <section className="sec w pgs clara" id="perguntas">
      <h2 className="h2">Perguntas</h2>
      <div>
        {perguntas.map(([pergunta, resposta], i) => (
          <div className={i ? 'pg' : 'pg on'} key={pergunta}>
            <h3>
              <button type="button" aria-expanded={!i} aria-controls={`resposta-${i}`}>
                <span>{pergunta}</span>
                <span className="se">
                  <Seta />
                </span>
              </button>
            </h3>
            <div className="co" id={`resposta-${i}`}>
              <div>
                <p>{resposta}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
