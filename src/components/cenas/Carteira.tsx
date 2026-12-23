import type { CSSProperties } from 'react';
import { carteiraEstreita, carteiraLarga } from '../../config/fotos.ts';
import { site } from '../../config/site.ts';
import { distancia, gradeEstreita, gradeLarga, lugares, opacidade, type Grade, type Lugar } from '../../lib/carteira.ts';
import { Padaria } from '../Padaria.tsx';
import { RevelarCarteira } from '../RevelarCarteira.tsx';
import { Rosto } from '../Rosto.tsx';

const iniciais = (
  'JB RL CR ML TO GC PM BN LF SM EC NS VP IR RE CN MF TL GA PI BE LC SF DO NC VL IC RB CL MD TE FM PC BA LA SD DL ' +
  'NA VE HO PV CE MB TB FE PA AR JP SB DC MS VC HC PS CC LU SV FB OR AM JM RS CV MP VA GR PP CA LP SR ES OF AC JC ' +
  'RM CS MM TR GI PN BR LM SO EL NV VS JA RF CO MG TM GB PL BL LE SL EA NO VM IM RC CM ME TI FR PG BC LB SE DM NB ' +
  'VI IB RA CG MC TC FL PB'
).split(' ');

const largos = lugares(gradeLarga);
const estreitos = lugares(gradeEstreita);

const atraso = (lugar: Lugar, grade: Grade, lista: Lugar[]) => {
  const maior = Math.max(...lista.map((l) => distancia(l, grade.padaria)));
  return `${((distancia(lugar, grade.padaria) / maior) * 1.5).toFixed(3)}s`;
};

function variaveis(indice: number): CSSProperties {
  const largo = largos[indice]!;
  const nomeNoIndice = carteiraLarga[indice]!;
  const estreito = estreitos[site.fotos === 'nenhuma' ? indice : carteiraEstreita.indexOf(nomeNoIndice)]!;
  return {
    '--c': largo.coluna,
    '--l': largo.linha,
    '--o': opacidade(largo, gradeLarga).toFixed(2),
    '--d': atraso(largo, gradeLarga, largos),
    '--cm': estreito.coluna,
    '--lm': estreito.linha,
    '--om': opacidade(estreito, gradeEstreita).toFixed(2),
    '--dm': atraso(estreito, gradeEstreita, estreitos),
  } as CSSProperties;
}

export function Carteira() {
  return (
    <section className="cena carteira" data-cena="carteira" data-tema="preto">
      <h2 className="titulo">Agora multiplique pela carteira.</h2>
      <RevelarCarteira>
        <div
          className="grade-clientes"
          role="img"
          aria-label="120 clientes representados por círculos. Padaria Estrela diz: Que aviso? Não recebi nada."
        >
          {carteiraLarga.map((nome, indice) =>
            site.fotos === 'nenhuma' ? (
              <span className="cliente inicial" style={variaveis(indice)} key={nome}>
                {iniciais[indice]}
              </span>
            ) : (
              <Rosto className="cliente" style={variaveis(indice)} nome={nome} key={nome} />
            ),
          )}
          <Padaria className="padaria" />
          <p className="resposta-padaria" aria-hidden="true">
            <small>Padaria Estrela</small>
            Que aviso? Não recebi nada.
          </p>
        </div>
      </RevelarCarteira>
      <div className="total">
        <p className="total-numero">120</p>
        <p>
          clientes para conferir, um por um<small>Exemplo</small>
        </p>
      </div>
    </section>
  );
}
