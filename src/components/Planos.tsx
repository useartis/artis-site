import Link from 'next/link';
import { contato } from '../config/links.ts';
import { precos, semValor } from '../config/planos.ts';

const inclui = [
  ['Carteira de clientes', 'Os dados de cada empresa em um lugar.'],
  ['Aviso com a sua recomendação', 'Você escreve, a Artis monta a página.'],
  ['Página do cliente', 'Abre no celular, sem senha e sem aplicativo.'],
  ['Mesa', 'Mostra só quem ainda precisa de você.'],
  ['Registro de cada resposta', 'Quem respondeu, quando e o texto exato.'],
  ['Equipe inteira', precos.equipe],
] as const;

export function Planos({ titulo }: { titulo: [string, string] }) {
  return (
    <section className="sec" id="planos">
      <h2>
        {titulo[0]}
        <br />
        {titulo[1]}
      </h2>
      <div className="pl">
        {precos.planos.map((p, i) => (
          <div key={p.nome}>
            <h3 className="pl-nome">
              {p.nome}
              <span>por mês, por escritório</span>
            </h3>
            {precos.confirmados ? (
              <p className="pl-valor">
                <small>R$</small>
                {p.valor}
              </p>
            ) : (
              <p className="pl-estudo">{semValor}</p>
            )}
            <div className="pl-pe">
              <p>
                <b>Até {p.ate} empresas</b>
                <span>{p.para}</span>
              </p>
              <Link href={contato.href} className={i ? 'bt' : 'bt claro'}>
                Quero o {p.nome}
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="inc">
        <h3>Nos dois planos</h3>
        <ul>
          {inclui.map(([nome, o]) => (
            <li key={nome}>
              <b>{nome}</b>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="sem">
        <p>
          {precos.semTaxa}
          <br />
          {precos.semFidelidade}
        </p>
      </div>
    </section>
  );
}
