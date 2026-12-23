import { Botao } from '../Botao.tsx';
import { Mais, SetaDireita } from '../icones.tsx';

const avisos = [
  { nome: 'Regime do Simples', situacao: 'faltam 34 de 120' },
  { nome: 'Documentos de dezembro', situacao: 'faltam 12 de 120' },
  { nome: 'Férias coletivas', situacao: 'todos responderam' },
];

const totais = [
  { n: 71, rotulo: 'Concordo', tom: 'concordo', onde: '' },
  { n: 9, rotulo: 'Quer conversar', tom: 'conversar', onde: '' },
  { n: 6, rotulo: 'Não se aplica', tom: 'nao-se-aplica', onde: 'so-largo' },
  { n: 14, rotulo: 'Abriu, não respondeu', curto: 'Não respondeu', tom: 'abriu', onde: 'so-largo' },
  { n: 20, rotulo: 'Não abriu', tom: 'nao-abriu', onde: 'so-largo' },
  { n: 34, rotulo: 'Faltam', tom: null, onde: 'so-celular' },
];

const linhas = [
  { cliente: 'Padaria Estrela', situacao: 'Não abriu', tom: 'nao-abriu', quando: 'Conversa segunda, 09:12', nome: null },
  { cliente: 'Oficina Dois Irmãos', situacao: 'Abriu, não respondeu', curta: 'Abriu', tom: 'abriu', quando: 'Aberto terça, 08:40', nome: null },
  { cliente: 'Pet Shop Focinho', situacao: 'Quer conversar', curta: 'Conversar', tom: 'conversar', quando: 'Respondeu segunda, 14:22', nome: 'Carla Nunes' },
  { cliente: 'Mercado Boa Vista', situacao: 'Concordo', tom: 'concordo', quando: 'Respondeu segunda, 10:03', nome: 'João Prado' },
  { cliente: 'Studio Clara', situacao: 'Concordo', tom: 'concordo', quando: 'Respondeu segunda, 09:31', nome: 'Clara Reis' },
  { cliente: 'Gráfica Ponto', situacao: 'Não se aplica', tom: 'nao-se-aplica', quando: 'Respondeu segunda, 09:20', nome: 'Ivo Melo' },
];

export function Painel() {
  return (
    <section className="cena painel" data-cena="painel" data-tema="branco">
      <h2 className="titulo">Um aviso. A carteira inteira na mesma tela.</h2>
      <div
        className="quadro"
        role="img"
        aria-label="Exemplo do painel: 120 clientes, 71 concordam, 9 querem conversar, 6 não se aplicam, 14 abriram e não responderam e 20 não abriram."
      >
        <div className="quadro-lateral" aria-hidden="true">
          <strong>Contabilidade Modelo</strong>
          <small>Avisos</small>
          <ul>
            {avisos.map((a) => (
              <li key={a.nome}>
                <b>{a.nome}</b>
                <small>{a.situacao}</small>
              </li>
            ))}
          </ul>
          <span className="novo-aviso">
            <Mais tamanho={18} />
            Novo aviso
          </span>
        </div>
        <div className="quadro-miolo" aria-hidden="true">
          <div className="quadro-topo">
            <div>
              <p className="quadro-titulo">Regime do Simples</p>
              <p className="apagado so-largo">Tela de exemplo, 120 clientes</p>
              <p className="apagado so-celular">120 clientes · tela de exemplo</p>
            </div>
            <span className="cobrar">
              Cobrar os 34 que faltam
              <SetaDireita tamanho={18} />
            </span>
          </div>
          <div className="barra">
            {totais.map((t) => t.tom && <span className={`tom-${t.tom}`} style={{ flexGrow: t.n }} key={t.tom} />)}
          </div>
          <dl className="totais">
            {totais.map((t) => (
              <div className={t.onde} key={t.rotulo}>
                <dt>{t.n}</dt>
                <dd>
                  <span className={t.curto && 'so-desktop'}>{t.rotulo}</span>
                  {t.curto && <span className="ate-desktop">{t.curto}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <div className="tabela">
            <div className="tabela-cabeca">
              <span>Cliente</span>
              <span>Situação</span>
              <span>Última movimentação</span>
              <span className="so-desktop">Nome informado</span>
            </div>
            {linhas.map((l, i) => (
              <div className="tabela-linha" key={l.cliente}>
                <b>{l.cliente}</b>
                <span className="situacao">
                  <span className={`etiqueta tom-${l.tom}`}>
                    <span className={l.curta && 'so-largo'}>{l.situacao}</span>
                    {l.curta && <span className="so-celular">{l.curta}</span>}
                  </span>
                </span>
                <span className={i < 2 ? 'quando' : 'quando so-largo'}>{l.quando}</span>
                <span className={i < 2 ? 'informado so-desktop' : l.nome ? 'informado nao-medio' : 'informado'}>
                  {l.nome ?? <i>ninguém ainda</i>}
                </span>
              </div>
            ))}
          </div>
          <div className="abas">
            {avisos.map((a) => (
              <span key={a.nome}>{a.nome}</span>
            ))}
            <span className="abas-novo">
              <Mais tamanho={18} />
              Novo aviso
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
