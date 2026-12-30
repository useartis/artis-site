import Link from 'next/link';
import { contato, instagram, paginas } from '../config/links.ts';
import { site } from '../config/site.ts';
import { texto } from '../lib/pendencias.ts';

// o final "A." e o rodapé
export function Fecho() {
  return (
    <footer className="fecho" data-tema="preto" data-atras-do-menu>
      <p className="fecho-a" aria-hidden="true">
        A.
      </p>
      <Link href={contato.href} className="bt invertido fecho-contato">
        {contato.rotulo}
      </Link>
      <nav className="fecho-pe" aria-label="Rodapé">
        {paginas.map((p) => {
          const Ir = 'astro' in p ? 'a' : Link;
          return (
            <Ir key={p.id} href={p.href}>
              {p.rotulo}
            </Ir>
          );
        })}
        <a href={instagram} rel="noopener">
          Instagram
        </a>
        <Link href="/privacidade">Privacidade</Link>
        <Link href="/termos">Termos</Link>
        <span>{site.nome}, 2027</span>
      </nav>
      <p className="fecho-aviso">
        {site.nome} é um projeto em validação de {texto(site.responsavel)}. Telas, nomes e conversas são exemplos.
        WhatsApp é marca da Meta; a {site.nome} não tem vínculo com ela.
      </p>
    </footer>
  );
}
