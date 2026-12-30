import { instagram, paginas } from '../config/links.ts';
import { site } from '../config/site.ts';
import { texto } from '../lib/pendencias.ts';

export function Rodape() {
  return (
    <footer className="rod esc">
      <div className="w">
        <ul>
          {[
            ...paginas,
            { href: '/privacidade', rotulo: 'Privacidade' },
            { href: '/termos', rotulo: 'Termos' },
            { href: instagram, rotulo: 'Instagram' },
          ].map((p) => (
            <li key={p.href}>
              <a href={p.href}>{p.rotulo}</a>
            </li>
          ))}
        </ul>
        <p>
          {site.nome} é um projeto em validação de {texto(site.responsavel)}. Telas, nomes e conversas são exemplos.
          WhatsApp é marca da Meta; a {site.nome} não tem vínculo com ela.
        </p>
      </div>
    </footer>
  );
}
