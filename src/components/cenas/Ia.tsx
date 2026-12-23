import { Celular } from '../Celular.tsx';
import { SetaCima } from '../icones.tsx';
import { Roteiro } from '../Roteiro.tsx';

const faltando = [
  { sigla: 'OD', nome: 'Oficina Dois Irmãos', situacao: 'abriu', tom: 'abriu' },
  { sigla: 'BT', nome: 'Bar do Tito', situacao: 'não abriu', tom: 'nao-abriu' },
  { sigla: 'CS', nome: 'Clínica Sorriso', situacao: 'não abriu', tom: 'nao-abriu' },
];

function Pensando({ className = '' }: { className?: string }) {
  return (
    <span className="ia-espera">
      <span className={`ia-pensando ${className}`}>
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}

export function Ia() {
  return (
    <section className="cena ia" data-cena="ia" data-tema="bege-escuro">
      <div className="ia-texto">
        <h2 className="titulo">A ideia: perguntar quem falta, pelo celular.</h2>
        <p className="ia-nota">Em estudo, ainda não funciona. O Claude aparece como exemplo.</p>
      </div>
      <Roteiro nome="ia">
        <Celular descricao="Exemplo de conversa com o Claude sobre quem falta responder. Em estudo.">
          <div className="pagina-ia">
            <div className="ia-topo">
              <span>Claude</span>
              <small>exemplo, em estudo</small>
            </div>
            <div className="ia-ola">
              <p>Bom dia, Marina</p>
              <small>120 clientes na carteira</small>
            </div>
            <div className="ia-conversa">
              <p className="pergunta">Quem falta no Simples?</p>
              <Pensando />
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
              <Pensando className="segunda" />
              <div className="rascunho">
                <p>Oi! Falta só a sua resposta sobre o Simples. Consegue ver hoje?</p>
                <span>
                  <i>Editar</i>
                  <i className="abrir">Abrir no WhatsApp</i>
                </span>
              </div>
            </div>
            <div className="ia-perguntar">
              <span className="ia-dica">Pergunte ao Claude</span>
              <span className="ia-digitado" />
              <i>
                <SetaCima tamanho={18} />
              </i>
            </div>
          </div>
        </Celular>
      </Roteiro>
    </section>
  );
}
