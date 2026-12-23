import { Celular } from '../Celular.tsx';
import { Check, Navegador, Predio, SemSenha, SetaDireita } from '../icones.tsx';
import { Roteiro } from '../Roteiro.tsx';

const vantagens = [
  { texto: 'Sem senha', Icone: SemSenha },
  { texto: 'Sem aplicativo', Icone: Navegador },
  { texto: 'Com o nome do seu escritório', Icone: Predio },
];

export function Resposta() {
  return (
    <section className="cena resposta" data-cena="resposta" data-tema="bege">
      <div className="resposta-texto">
        <h2 className="titulo">Seu cliente só abre e responde.</h2>
        <Roteiro nome="vantagens">
          <ul>
            {vantagens.map(({ texto, Icone }) => (
              <li key={texto}>
                <i>
                  <Icone tamanho={24} />
                </i>
                {texto}
              </li>
            ))}
          </ul>
        </Roteiro>
      </div>
      <Roteiro nome="resposta">
        <Celular descricao="Exemplo da página do cliente: ele escreve o nome, toca em Concordo e vê a resposta confirmada.">
          <div className="pagina-cliente">
            <div className="pagina-escritorio">
              <span className="selo">CM</span>
              <span>
                <strong>Contabilidade Modelo</strong>
                <small>para Padaria Estrela</small>
              </span>
            </div>
            <div className="pagina-aviso">
              <p className="pagina-titulo">Regime do Simples</p>
              <p>Olhamos o ano da sua empresa e recomendamos continuar como está. Você concorda?</p>
            </div>
            <div className="pagina-resposta">
              <small>Seu nome</small>
              <span className="campo">
                <span className="campo-nome">Marcos Lima</span>
              </span>
              <span className="escolha marcada">
                Concordo
                <i>
                  <Check tamanho={18} />
                </i>
              </span>
              <span className="escolha">
                Quero conversar
                <i>
                  <SetaDireita tamanho={16} />
                </i>
              </span>
              <span className="escolha">
                Não se aplica
                <i>
                  <SetaDireita tamanho={16} />
                </i>
              </span>
              <small>
                O escritório recebe o nome informado e a resposta. Ficam registrados data, horário, endereço IP e
                navegador.
              </small>
            </div>
            <div className="confirmada">
              <i>
                <Check tamanho={40} />
              </i>
              <p className="pagina-titulo">Resposta enviada</p>
              <p>A Contabilidade Modelo já recebeu.</p>
              <dl>
                <dt>Aviso</dt>
                <dd>Regime do Simples</dd>
                <dt>Resposta</dt>
                <dd>Concordo</dd>
                <dt>Nome</dt>
                <dd>Marcos Lima</dd>
                <dt>Quando</dt>
                <dd>quarta, 10:54</dd>
              </dl>
            </div>
          </div>
          <span className="toque" />
        </Celular>
      </Roteiro>
    </section>
  );
}
