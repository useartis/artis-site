import type { CSSProperties } from 'react';
import { cobranca } from '../../config/fotos.ts';
import { site } from '../../config/site.ts';
import { colunas, faltam, indiceDaPadaria, lugar, totalDeClientes } from '../../lib/cobranca.ts';
import { FilaDeCobranca } from '../FilaDeCobranca.tsx';
import { Check } from '../icones.tsx';
import { Padaria } from '../Padaria.tsx';
import { Rosto } from '../Rosto.tsx';
import { Roteiro } from '../Roteiro.tsx';

function lugarNasTelas(larga: number, media: number, estreita: number): CSSProperties {
  const g = lugar(larga, colunas.larga);
  const m = lugar(media, colunas.media);
  const p = lugar(estreita, colunas.estreita);
  return {
    '--c': g.coluna,
    '--l': g.linha,
    '--cm': m.coluna,
    '--lm': m.linha,
    '--cp': p.coluna,
    '--lp': p.linha,
  } as CSSProperties;
}

export function Cobranca() {
  const semRostos = site.fotos === 'nenhuma';
  return (
    <section className="cena cobranca" data-cena="cobranca" data-tema="branco">
      <div className="cobranca-carteira">
        <h2 className="titulo">Cobre 34 clientes, não 120.</h2>
        <Roteiro nome="cobranca">
          <div role="img" aria-label="Exemplo da fila de cobrança: 34 clientes faltam e 86 responderam.">
            <div className="grade-cobranca" aria-hidden="true">
              {faltam.map((indice, i) =>
                semRostos ? (
                  <span className="falta pendente" style={lugarNasTelas(indice, indice, indice)} key={indice} />
                ) : (
                  <Rosto className="falta" style={lugarNasTelas(indice, indice, indice)} nome={cobranca[i]!} key={indice} />
                ),
              )}
              <Padaria
                className="falta primeiro-da-fila"
                key="padaria"
              />
              {Array.from({ length: totalDeClientes - faltam.length - 1 }, (_, i) => (
                <span className="respondeu" key={i}>
                  <Check />
                </span>
              ))}
            </div>
            <ul className="legenda" aria-hidden="true">
              <li>
                {semRostos ? <span className="pendente" /> : <Rosto nome={cobranca[0]} />}
                34 faltam
              </li>
              <li>
                <span className="respondeu">
                  <Check />
                </span>
                86 responderam
              </li>
            </ul>
          </div>
        </Roteiro>
      </div>
      <div className="cobranca-fila">
        <FilaDeCobranca />
      </div>
    </section>
  );
}
