import type { ReactNode } from 'react';
import { Wifi } from './icones.tsx';

export function Celular({ descricao, children }: { descricao: string; children: ReactNode }) {
  return (
    <div className="celular" role="img" aria-label={descricao}>
      <div className="aparelho" aria-hidden="true">
        <span className="aro" />
        <span className="tecla tecla-1" />
        <span className="tecla tecla-2" />
        <span className="tecla tecla-3" />
        <span className="tecla tecla-4" />
        <div className="visor">
          <span className="hora">9:41</span>
          <span className="ilha" />
          <span className="sinais">
            <span className="antena">
              <i />
              <i />
              <i />
              <i />
            </span>
            <Wifi tamanho={18} />
            <span className="bateria" />
          </span>
          {children}
          <span className="barra-inicio" />
        </div>
      </div>
    </div>
  );
}
