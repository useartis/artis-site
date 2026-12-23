import { Botao } from '../Botao.tsx';
import { Pontos, SetaCima, Sorriso } from '../icones.tsx';
import { Padaria } from '../Padaria.tsx';
import { Roteiro } from '../Roteiro.tsx';

const enviadas = [
  { dia: 'segunda', texto: 'Bom dia! Preciso da sua resposta sobre o regime do Simples.', hora: '09:12' },
  { dia: 'quarta', texto: 'Oi, conseguiu ver?', hora: '10:40' },
  { dia: 'sexta', texto: 'É até hoje, me confirma?', hora: '16:05' },
];

const descricao = (vezes: string) =>
  `Exemplo de conversa: o escritório escreve ${vezes} vezes e o cliente responde que não recebeu nada.`;

export function Abertura() {
  return (
    <section className="cena abertura" data-cena="abertura" data-tema="branco">
      <div className="abertura-texto">
        <h1 className="titulo">O cliente diz que nunca viu o aviso.</h1>
        <p className="linha-fina">Sistema de avisos para escritório de contabilidade.</p>
        <div className="abertura-acao">
          <Botao tipo="link" href="#conversa">
            Falar do meu escritório
          </Botao>
          <p className="nota">Em construção. As telas são exemplos.</p>
        </div>
      </div>
      <div className="abertura-exemplo">
        <span className="leitor so-largo" role="img" aria-label={descricao('três')} />
        <span className="leitor so-celular" role="img" aria-label={descricao('duas')} />
        <Roteiro nome="conversa" className="chat-moldura">
          <div className="chat" aria-hidden="true">
            <div className="chat-topo">
              <Padaria className="chat-foto" preguicosa={false} />
              <span>
                <strong>Padaria Estrela</strong>
                <small className="chat-situacao">
                  <span className="chat-parado">conversa de exemplo</span>
                  <span className="chat-digitando">digitando…</span>
                </small>
              </span>
              <Pontos tamanho={22} />
            </div>
            <div className="chat-corpo">
              {enviadas.map((m) => (
                <div className={`chat-dia chat-${m.dia}`} key={m.dia}>
                  <small>{m.dia}</small>
                  <p className="balao balao-enviado">
                    {m.texto}
                    <small>{m.hora}</small>
                  </p>
                </div>
              ))}
              <div className="chat-dia">
                <small>segunda</small>
                <div className="recebida">
                  <Padaria className="foto-mensagem" preguicosa={false} />
                  <p className="digitando">
                    <i />
                    <i />
                    <i />
                  </p>
                  <p className="balao balao-recebido">
                    <span>Que aviso? Não recebi nada.</span>
                    <small>11:30</small>
                  </p>
                </div>
              </div>
            </div>
            <div className="chat-escrever">
              <span className="chat-campo">
                <Sorriso tamanho={22} />
                Mensagem
              </span>
              <span className="redondo">
                <SetaCima tamanho={22} />
              </span>
            </div>
          </div>
        </Roteiro>
      </div>
    </section>
  );
}
