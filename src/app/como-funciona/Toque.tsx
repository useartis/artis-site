'use client';

import { useState } from 'react';
import { TelaDoCliente, type Resposta } from '../../components/Fone.tsx';
import { Passos } from '../../components/Passos.tsx';
import { sorriso } from './cliente.tsx';

export function Toque() {
  const [resposta, setResposta] = useState<Resposta>('c');
  const [virado, setVirado] = useState(false);

  return (
    <Passos className="toque" total={2}>
      {(passo, largo) => {
        const aberta = (passo === 0) !== virado;
        return (
          <>
            <p className="g um" data-texto="toque." data-larga="577" data-estreita="200" data-base-larga="517" data-base-estreita="160">
              Um
            </p>
            <p className="g toque-palavra" data-texto="toque." data-larga="577" data-estreita="200" data-base-larga="517" data-base-estreita="160">
              toque.
            </p>
            <div className="toque-fone">
              <div className={largo ? 'fone' : 'fone-liso'}>
                <div className="camada camada-passo" data-ativo={aberta || undefined}>
                  <TelaDoCliente
                    cliente={sorriso}
                    moldura={largo}
                    aoResponder={(r) => {
                      setResposta(r);
                      setVirado(passo === 0);
                    }}
                  />
                </div>
                <div className="camada camada-passo" data-ativo={!aberta || undefined}>
                  <TelaDoCliente cliente={sorriso} moldura={largo} resposta={resposta} />
                </div>
              </div>
            </div>
            {largo && (
              <p className="t legenda">
                Seu cliente abre
                <br />e responde. Sem senha
                <br />e sem aplicativo.
              </p>
            )}
            <button type="button" className="bt canto" onClick={() => setVirado(!virado)}>
              {aberta ? 'Ver o registro' : 'Ver a página do cliente'}
            </button>
          </>
        );
      }}
    </Passos>
  );
}
