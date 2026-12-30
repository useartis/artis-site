'use client';

import { respostas, type Resposta } from '../../components/Fone.tsx';
import { Passos } from '../../components/Passos.tsx';

const registros: readonly (readonly [empresa: string, pessoa: string, resposta: Resposta, quando: string])[] = [
  ['Clínica Sorriso', 'Lia Souza', 'c', '17/3/2027, 10:28'],
  ['Escola Caminho', 'Sara Lopes', 'l', '16/3/2027, 16:05'],
  ['Gráfica Ponto', 'Ivo Melo', 'n', '15/3/2027, 17:31'],
  ['Bar do Caio', 'Caio Moura', 'c', '15/3/2027, 9:14'],
  ['Studio Lume', 'Íris Melo', 'c', '15/3/2027, 8:50'],
  ['Café Jacinto', 'Rui Jacinto', 'c', '12/3/2027, 15:22'],
];

const destaques = 3;

export function Registro() {
  return (
    <Passos className="registros" total={destaques}>
      {(passo) => (
        <>
          {registros.slice(0, destaques).map(([empresa, pessoa, resposta, quando], i) => (
            <div key={empresa} className="registro-folha camada-passo" data-ativo={i === passo || undefined}>
              <p className="registro-topo">
                <span className="t">{empresa}</span>
                <span>{quando}</span>
              </p>
              <p
                className="g registro-grande"
                data-texto={respostas[resposta]}
                data-larga="1376"
                data-estreita="342"
                data-base-larga="412"
                data-base-estreita="300"
              >
                {respostas[resposta]}
              </p>
              <p className="registro-pessoa">
                <span className="t">{pessoa}</span>
                <span>nome informado, não conferido</span>
              </p>
              <ul>
                {registros.slice(i + 1, i + 4).map(([outra, , r, hora]) => (
                  <li key={outra}>
                    <span className="t">{outra}</span>
                    <span>{respostas[r]}</span>
                    <span>{hora}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="t legenda">Cada resposta vira um registro.</p>
          <button
            type="button"
            className="bt canto"
            onClick={(e) => {
              const cena = e.currentTarget.closest<HTMLElement>('.palco-secao')!;
              const tela = cena.querySelector<HTMLElement>('.palco-preso')!.clientHeight;
              const topo = window.scrollY + cena.getBoundingClientRect().top;
              window.scrollTo({ top: topo + ((passo + 1) % destaques) * tela, behavior: 'smooth' });
            }}
          >
            Ver um registro
          </button>
        </>
      )}
    </Passos>
  );
}
