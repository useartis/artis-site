'use client';

import { TelaDoCliente } from '../../components/Fone.tsx';
import { Passos } from '../../components/Passos.tsx';
import { sorriso } from './cliente.tsx';

const etapas = [
  ['Recomenda', 'Você diz o que é melhor para cada cliente.'],
  ['Responde', 'O cliente abre a página e toca na resposta.'],
  ['Cobra', 'Você vê na hora quem ainda falta.'],
  ['Registra', 'Cada resposta fica guardada, com nome e horário.'],
] as const;

export function Etapas() {
  return (
    <Passos className="etapas" total={etapas.length}>
      {(passo, largo) => {
        const cartoes = [
          <div key="recomenda" className="cartao-texto">
            <b>Maurício recomenda</b>
            <p className="t cartao-grande">
              Regime
              <br />
              regular
            </p>
            <p className="cartao-nota">
              Clínica Sorriso
              <br />a partir de julho
            </p>
          </div>,
          <div key="responde" className="cartao-fone">
            <div className={largo ? 'fone' : 'fone-liso'}>
              <TelaDoCliente cliente={sorriso} moldura={largo} />
            </div>
          </div>,
          <div key="cobra" className="cartao-texto">
            <span className="etiqueta">Não abriu</span>
            <p className="t cartao-medio">Oficina do Beto</p>
            <p className="cartao-nota">Aviso criado há 7 dias</p>
            <span className="bt">Abrir conversa</span>
          </div>,
          <div key="registra" className="cartao-texto">
            <span className="marca" aria-hidden="true">
              A
            </span>
            <p className="t cartao-grande">Concordo</p>
            <p className="cartao-linha">
              <span className="t">Lia Souza</span>
              <span>nome informado</span>
            </p>
            <p className="cartao-linha">
              <span className="t">Clínica Sorriso</span>
              <span>17/3/2027, 10:28</span>
            </p>
          </div>,
        ];
        return (
          <>
            <ol className="etapas-lista">
              {etapas.map(([nome], i) => (
                <li key={nome} className="g" data-ativo={i === passo || undefined}>
                  {nome}
                </li>
              ))}
            </ol>
            <div className="cartao">
              {cartoes.map((cartao, i) => (
                <div key={cartao.key} className="camada-passo" data-ativo={i === passo || undefined}>
                  {cartao}
                </div>
              ))}
            </div>
            {etapas.map(([nome, legenda], i) => (
              <p key={nome} className="t legenda camada-passo" data-ativo={i === passo || undefined}>
                {legenda}
              </p>
            ))}
          </>
        );
      }}
    </Passos>
  );
}
