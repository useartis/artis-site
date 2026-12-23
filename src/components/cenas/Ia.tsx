import { Celular } from '../Celular.tsx';
import { SetaCima, Voltar } from '../icones.tsx';

const faltando = [
  { sigla: 'OD', nome: 'Oficina Dois Irmãos', situacao: 'abriu', tom: 'abriu' },
  { sigla: 'BT', nome: 'Bar do Tito', situacao: 'não abriu', tom: 'nao-abriu' },
  { sigla: 'CS', nome: 'Clínica Sorriso', situacao: 'não abriu', tom: 'nao-abriu' },
];

export function Ia() {
  return (
    <section className="cena ia" data-cena="ia" data-tema="bege-escuro">
      <div className="ia-texto">
        <p className="em-estudo">Em estudo, ainda não funciona</p>
        <h2 className="titulo">A ideia: perguntar quem falta, pelo celular.</h2>
      </div>
      <Celular descricao="Exemplo de conversa com uma IA sobre quem falta responder. Em estudo.">
        <div className="pagina-ia">
          <div className="ia-topo">
            <span>
              <Voltar />
              Sua IA
            </span>
            <small>exemplo</small>
          </div>
          <div className="ia-conversa">
            <p className="pergunta">Quem falta no Simples?</p>
            <p className="ia-total">Faltam 33 de 120</p>
            <span className="barra barra-ia">
              <span className="tom-concordo" style={{ flexGrow: 220 }} />
              <span className="tom-abriu" style={{ flexGrow: 35 }} />
              <span className="tom-nao-abriu" style={{ flexGrow: 48 }} />
            </span>
            <ul>
              {faltando.map((f) => (
                <li key={f.sigla}>
                  <i>{f.sigla}</i>
                  <b>{f.nome}</b>
                  <span className={`etiqueta tom-${f.tom}`}>{f.situacao}</span>
                </li>
              ))}
            </ul>
            <p className="apagado so-largo">e mais 30</p>
            <p className="apagado so-celular">e mais 31</p>
            <p className="pergunta">Escreve para a Oficina.</p>
            <div className="rascunho">
              <p>Oi! Falta só a sua resposta sobre o Simples. Consegue ver hoje?</p>
              <span>
                <i>Editar</i>
                <i className="abrir">Abrir no WhatsApp</i>
              </span>
            </div>
          </div>
          <div className="ia-perguntar">
            Pergunte da sua carteira
            <i>
              <SetaCima tamanho={18} />
            </i>
          </div>
        </div>
      </Celular>
    </section>
  );
}
