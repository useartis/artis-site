import { contato } from '../config/links.ts';
import { precos, semValor } from '../config/planos.ts';
import { Certo } from './icones.tsx';

const comum = [
  ['Aviso com a sua recomendação', 'Você escreve, a Artis monta a página.'],
  ['Página do cliente', 'Abre no celular, sem senha e sem aplicativo.'],
  ['Mesa', 'Mostra só quem ainda precisa de você.'],
  ['Registro de cada resposta', 'Quem respondeu, quando e o texto exato.'],
  ['Equipe inteira', precos.equipe],
] as const;

export function Planos({ fala = contato.href }: { fala?: string }) {
  return (
    <div className="pls">
      {precos.planos.map((plano, i) => (
        <article className={i ? 'pl d' : 'pl'} key={plano.nome} data-ate={plano.ate}>
          <div className="c1">
            <h3>{plano.nome}</h3>
            <span className="cabe">{plano.para}</span>
          </div>
          <div className="ate">
            <b>{plano.ate}</b>
            <span>
              empresas
              <br />
              na carteira
            </span>
          </div>
          <div className="ac">
            <span className="vl">{precos.confirmados ? `R$ ${plano.valor} por mês` : semValor}</span>
            <a className="bt" href={fala} data-fala>
              Quero o {plano.nome}
            </a>
          </div>
          <ul>
            {[[`Até ${plano.ate} empresas`, 'Os dados de cada uma em um lugar.'] as const, ...comum].map(([nome, o]) => (
              <li key={nome}>
                <Certo />
                <b>{nome}</b>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
