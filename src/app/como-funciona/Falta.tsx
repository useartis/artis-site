'use client';

import { Passos } from '../../components/Passos.tsx';

const clientes = [
  ['Bar do Caio', 'Abriu ontem, 8:12', 'Abriu'],
  ['Studio Lume', 'Aviso criado há 7 dias', 'Não abriu'],
  ['Café Jacinto', 'Abriu ontem, 11:05', 'Abriu'],
  ['Oficina do Beto', 'Aviso criado há 7 dias', 'Não abriu'],
  ['Mercado Silva', 'Aviso criado há 7 dias', 'Não abriu'],
  ['Loja Trevo', 'Abriu segunda, 11:05', 'Abriu'],
  ['Casa das Tintas', 'Aviso criado há 7 dias', 'Não abriu'],
  ['Papelaria Sol', 'Aviso criado há 7 dias', 'Não abriu'],
  ['Salão Íris', 'Abriu segunda, 10:22', 'Abriu'],
] as const;

// quantos respondem enquanto se rola; depois deles vem o passo que abre a conversa
const respondem = 3;
const numeros = [34, 33, 32, 31];

export function Falta() {
  return (
    <Passos className="falta" total={respondem + 2}>
      {(passo) => {
        const sairam = Math.min(passo, respondem);
        const conversa = passo > respondem;
        return (
          <>
            <p className="g falta-palavra" data-texto="Faltam" data-larga="324" data-estreita="180" data-base-larga="176" data-base-estreita="140">
              Faltam
            </p>
            {numeros.map((n, i) => (
              <p
                key={n}
                className="g falta-numero camada-passo"
                data-ativo={i === sairam || undefined}
                data-texto="34"
                data-larga="738"
                data-estreita="240"
                data-base-larga="810"
                data-base-estreita="330"
              >
                {n}
              </p>
            ))}
            <ul className="falta-lista">
              {clientes.map(([nome, quando, situacao], i) => (
                <li key={nome} data-saiu={i < sairam || undefined}>
                  <div>
                    <p className="t">{nome}</p>
                    <p>{quando}</p>
                  </div>
                  <span className={situacao === 'Abriu' ? 'etiqueta fraca' : 'etiqueta'}>{situacao}</span>
                  {i === respondem && (
                    <div className="falta-conversa" data-ativo={conversa || undefined}>
                      <span className="bt">Abrir conversa</span>
                      <p>Oi, Beto! Falta só a sua resposta. Consegue ver hoje?</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="t legenda">Cobre só quem falta. A mensagem sai de você.</p>
          </>
        );
      }}
    </Passos>
  );
}
