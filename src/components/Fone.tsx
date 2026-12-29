import type { ReactNode } from 'react';

export const respostas = { c: 'Concordo', l: 'Quero conversar', n: 'Não se aplica' } as const;
export type Resposta = keyof typeof respostas;

const tracos: Record<Resposta, string> = {
  c: 'M5 12.5l4.5 4.5L19 7.5',
  l: 'M12 4a8 8 0 1 1-4 14.9L4 20l1.1-4A8 8 0 0 1 12 4z',
  n: 'M5 12h14',
};

export function Icone({ resposta }: { resposta: Resposta }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={tracos[resposta]} />
    </svg>
  );
}

function Sinal() {
  return (
    <svg viewBox="0 0 66 14" fill="currentColor" aria-hidden="true">
      <path d="M0 9h3v5H0zM5 6h3v8H5zM10 3h3v11h-3zM15 0h3v14h-3zM39.5 3.5h16v7h-16zM63 5h2v4h-2z" />
      <rect x="37.5" y="1.5" width="24" height="11" rx="3.5" fill="none" stroke="currentColor" />
    </svg>
  );
}

export type Cliente = {
  empresa: string;
  pessoa: string;
  // hora na barra do celular e data do registro
  hora: string;
  quando: string;
  quemRecomenda: string;
  titulo: ReactNode;
  recomendado: ReactNode;
  // ex.: "a partir de julho"
  aPartir?: string;
};

function Cabeca({ empresa }: { empresa: string }) {
  return (
    <div className="cab">
      <span className="cm">CM</span>
      <div>
        <b>Contabilidade Modelo</b>
        <br />
        <span>para {empresa}</span>
      </div>
    </div>
  );
}

type Props = {
  cliente: Cliente;
  // sem resposta: a página para responder; com resposta: o registro
  resposta?: Resposta;
  // false: sem a moldura de celular (no celular a pessoa já está com um na mão)
  moldura: boolean;
  // sem ela os botões são só desenho
  aoResponder?: (r: Resposta) => void;
};

// A página que o cliente abre. O toque é demonstração: nada é gravado nem enviado.
export function TelaDoCliente({ cliente, resposta, moldura, aoResponder }: Props) {
  const Botao = aoResponder ? 'button' : 'span';
  const botao = (r: Resposta) => (
    <Botao
      key={r}
      className={r === 'c' ? 'rp principal' : 'rp'}
      {...(aoResponder ? { type: 'button' as const, onClick: () => aoResponder(r) } : {})}
    >
      {respostas[r]}
      {moldura && <Icone resposta={r} />}
      {!moldura && r === 'c' && <Icone resposta={r} />}
    </Botao>
  );
  return (
    <div className={`tela ${resposta ? 'registrada' : ''} ${moldura ? '' : 'sem-moldura'}`} data-tema={resposta ? 'preto' : undefined}>
      {moldura && (
        <div className="st">
          {cliente.hora}
          <i />
          <Sinal />
        </div>
      )}
      <Cabeca empresa={cliente.empresa} />
      {resposta ? (
        <>
          <p className="t tela-titulo">Resposta registrada</p>
          <div className="registro">
            <b>Registro da sua resposta</b>
            <p className="t registro-resposta" data-longa={resposta !== 'c' || undefined}>
              {respostas[resposta]}
            </p>
            <dl>
              {[
                ['Respondeu', cliente.pessoa],
                ['Quando', cliente.quando],
                ['Empresa', cliente.empresa],
                ['Recomendou', cliente.quemRecomenda],
              ].map(([rotulo, valor]) => (
                <div key={rotulo}>
                  <dt>{rotulo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
          <span className="bt invertido pdf">Salvar em PDF</span>
        </>
      ) : (
        <>
          <p className="t tela-titulo">{cliente.titulo}</p>
          <div className="recomendado">
            <p>{cliente.aPartir ? `Recomendado, ${cliente.aPartir}` : 'Recomendado'}</p>
            <p className="t">{cliente.recomendado}</p>
          </div>
          <div className="responder">
            <b>Seu nome</b>
            <p>Responda só se você pode decidir pela empresa.</p>
            <div className="cp">{cliente.pessoa}</div>
            {botao('c')}
            <div className="outras">
              {botao('l')}
              {botao('n')}
            </div>
          </div>
        </>
      )}
      {moldura && <span className="alca" />}
    </div>
  );
}
