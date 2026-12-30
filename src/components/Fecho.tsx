import { contato } from '../config/links.ts';
import { Rodape } from './Rodape.tsx';

// o final "A." das páginas antigas, com o rodapé
export function Fecho() {
  return (
    <>
      <div className="fecho" data-tema="preto">
        <p className="fecho-a" aria-hidden="true">
          A.
        </p>
        <a href={contato.href} className="bt invertido fecho-contato">
          {contato.rotulo}
        </a>
      </div>
      <Rodape />
    </>
  );
}
