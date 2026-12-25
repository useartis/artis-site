import Link from 'next/link';
import { site } from '../config/site.ts';
import { texto } from '../lib/pendencias.ts';
import { Roteiro } from './Roteiro.tsx';

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-topo">
        <p>
          {site.nome} é um projeto em validação de {texto(site.responsavel)}.
          <br />
          <a href={`mailto:${texto(site.email)}`}>{texto(site.email)}</a>
        </p>
        <nav className="rodape-links" aria-label="Rodapé">
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos</Link>
          <Link href="/fontes">Dados e fontes</Link>
        </nav>
      </div>
      <Roteiro nome="rodape">
        <p className="logo rodape-logo">
          <span className="leitor">{site.nome}</span>
          {[...site.nome].map((letra, i) => (
            <span className="rodape-letra" aria-hidden="true" key={i}>
              <span>{letra}</span>
            </span>
          ))}
        </p>
      </Roteiro>
      <p className="rodape-aviso">
        Telas, nomes e conversas são exemplos. WhatsApp é marca da Meta e Claude é marca da Anthropic. A {site.nome} não
        tem vínculo com nenhuma das duas.
      </p>
    </footer>
  );
}
