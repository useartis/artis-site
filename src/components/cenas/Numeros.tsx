import { numeros } from '../../lib/numeros.ts';

export function Numeros() {
  return (
    <section className="cena numeros" data-cena="numeros" data-tema="bege">
      <h2 className="titulo">Não é só no seu escritório.</h2>
      <ul>
        {numeros.map((n) => (
          <li key={n.valor}>
            <p className="numero">
              {n.antes && <small>{n.antes} </small>}
              {n.valor}
            </p>
            <p className="numero-texto">{n.texto}</p>
            <p className="numero-fonte">{n.fonte}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
