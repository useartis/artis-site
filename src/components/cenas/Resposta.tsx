import { Celular } from '../Celular.tsx';
import { Check, SetaDireita } from '../icones.tsx';

export function Resposta() {
  return (
    <section className="cena resposta" data-cena="resposta" data-tema="bege">
      <div className="resposta-texto">
        <h2 className="titulo">Seu cliente só abre e responde.</h2>
        <ul>
          {['Sem senha', 'Sem aplicativo', 'Com o nome do seu escritório'].map((vantagem) => (
            <li key={vantagem}>
              <i>
                <Check tamanho={22} />
              </i>
              {vantagem}
            </li>
          ))}
        </ul>
      </div>
      <Celular descricao="Exemplo da página do cliente, com três opções de resposta.">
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
            <span className="campo">Marcos Lima</span>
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
        </div>
      </Celular>
    </section>
  );
}
