import type { Metadata } from 'next';
import { PaginaDeTexto } from '../../components/PaginaDeTexto.tsx';
import { site } from '../../config/site.ts';
import { numeros } from '../../lib/numeros.ts';

export const metadata: Metadata = { title: `Dados e fontes | ${site.nome}` };

export default function Fontes() {
  return (
    <PaginaDeTexto titulo="Dados e fontes">
      {numeros.map((n) => (
        <section key={n.valor}>
          <h2>{n.antes ? `${n.antes} ${n.valor}` : n.valor}</h2>
          <p>{n.texto}</p>
          <p>{n.fonte}</p>
          <ul>
            {n.links.map((link) => (
              <li key={link}>
                <a href={link} rel="noopener">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PaginaDeTexto>
  );
}
