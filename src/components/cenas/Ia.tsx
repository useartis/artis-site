import type { ReactNode } from 'react';
import { Celular } from '../Celular.tsx';
import { SetaCima } from '../icones.tsx';
import { Roteiro } from '../Roteiro.tsx';

// Logo ao lado da resposta: um arquivo de public/, só depois que a dona da marca autorizar. Vazio, não ocupa espaço.
const logo = null as string | null;

function Resposta({ texto, children }: { texto: string; children?: ReactNode }) {
  return (
    <div className="ia-resposta">
      <span className="ia-pensando">
        <i />
        <i />
        <i />
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo && <img src={logo} alt="" width={20} height={20} />}
      <p>
        {texto.split(' ').map((palavra, i) => (
          <span key={i}>{palavra} </span>
        ))}
      </p>
      {children}
    </div>
  );
}

export function Ia() {
  return (
    <section className="cena ia" data-cena="ia" data-tema="bege-escuro">
      <div className="ia-texto">
        <h2 className="titulo">A ideia: perguntar quem falta, pelo celular.</h2>
        <p className="ia-nota">Em estudo, ainda não funciona. O Claude aparece como exemplo.</p>
      </div>
      <Roteiro nome="ia" className="ia-cartao">
        <Celular descricao="Exemplo de conversa com o Claude sobre quem falta responder. Em estudo.">
          <div className="pagina-ia">
            <div className="ia-topo">
              <span>Claude</span>
              <small>exemplo, em estudo</small>
            </div>
            <div className="ia-ola">
              <p>Bom dia, Marina</p>
            </div>
            <div className="ia-conversa">
              <p className="pergunta">Quem falta no Simples?</p>
              <Resposta texto="Faltam 33 de 120. A Oficina Dois Irmãos abriu o aviso e não respondeu." />
              <p className="pergunta">Escreve para a Oficina.</p>
              <Resposta texto="“Oi! Falta só a sua resposta sobre o Simples. Consegue ver hoje?”">
                <span className="ia-acao">Abrir no WhatsApp</span>
              </Resposta>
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
