import type { CSSProperties } from 'react';
import { cobranca } from '../../config/fotos.ts';
import { site } from '../../config/site.ts';
import { colunas, faltam, indiceDaPadaria, lugar, totalDeClientes } from '../../lib/cobranca.ts';
import { Botao } from '../Botao.tsx';
import { Check } from '../icones.tsx';
import { Padaria } from '../Padaria.tsx';
import { Rosto } from '../Rosto.tsx';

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

const fila = [
  { cliente: 'Oficina Dois Irmãos', situacao: 'Abriu, não respondeu', tom: 'abriu' },
  { cliente: 'Bar do Tito', situacao: 'Não abriu', tom: 'nao-abriu' },
  { cliente: 'Clínica Sorriso', situacao: 'Não abriu', tom: 'nao-abriu' },
];

export function Cobranca() {
  const semRostos = site.fotos === 'nenhuma';
  return (
    <section className="cena cobranca" data-cena="cobranca" data-tema="branco">
      <div className="cobranca-carteira">
        <h2 className="titulo">Cobre 34 clientes, não 120.</h2>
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
      </div>
      <div className="cobranca-fila">
        <div className="cartao" aria-hidden="true">
          <div className="cartao-topo">
            <Padaria className="cartao-foto" />
            <div>
              <p className="cartao-nome">Padaria Estrela</p>
              <p className="apagado">Marcos Lima, não abriu</p>
            </div>
            <p className="cartao-conta">
              1 de 34<small className="conta-exemplo so-largo">Exemplo</small>
            </p>
          </div>
          <div className="balao-cobranca">
            <p>
              Oi, Marcos! Aqui é da Contabilidade Modelo. Falta a sua resposta sobre o regime do Simples. É só abrir e
              tocar em uma das três opções:
            </p>
            <p className="link-falso">
              <span className="so-largo">link do aviso da Padaria Estrela</span>
              <span className="so-celular">link do seu aviso</span>
            </p>
          </div>
          <div className="cartao-acoes">
            <Botao tipo="desenho">Abrir no WhatsApp</Botao>
            <span className="pular">Pular</span>
          </div>
          <div className="fila">
            <p className="apagado so-desktop">A seguir</p>
            <ul>
              {fila.map((f) => (
                <li key={f.cliente}>
                  {f.cliente}
                  <span className={`etiqueta tom-${f.tom}`}>{f.situacao}</span>
                </li>
              ))}
            </ul>
            <p className="apagado so-desktop">mais 30 na fila</p>
            <p className="apagado ate-desktop">mais 31 na fila</p>
          </div>
        </div>
        <p className="depois so-celular" aria-hidden="true">
          Depois: Oficina Dois Irmãos e mais 32<small>Exemplo</small>
        </p>
      </div>
    </section>
  );
}
