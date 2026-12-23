import Link from 'next/link';
import { site } from '../config/site.ts';
import { texto } from '../lib/pendencias.ts';
import { Logo } from './Logo.tsx';

export function Rodape() {
  return (
    <footer className="rodape">
      <Logo className="rodape-logo" />
      <div>
        <p>
          {site.nome} é um projeto em validação de {texto(site.responsavel)}. Contato: {texto(site.email)}.
          Telas, nomes e conversas são exemplos. WhatsApp é marca da Meta. A {site.nome} não tem vínculo com a
          Meta.
        </p>
        <p className="rodape-links">
          <Link href="/privacidade">Privacidade</Link>
          <span aria-hidden="true"> · </span>
          <Link href="/termos">Termos</Link>
          <span aria-hidden="true"> · </span>
          <Link href="/fontes">Dados e fontes</Link>
        </p>
      </div>
    </footer>
  );
}
