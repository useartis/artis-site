import { Concordou } from '../icones.tsx';

const passos = [
  'O cliente toca em Concordo',
  'A resposta vira uma folha com nome, empresa e horário',
  'A folha fica guardada na ficha dele',
];

const Resposta = () => (
  <>
    <Concordou />
    <span>
      <b>Concordo</b>
      <small>Nina Prado, nome informado</small>
    </span>
    <small className="tn">
      17/3/2027
      <br />
      10:32
    </small>
  </>
);

export function Registro() {
  return (
    <section className="cena clara" id="registro">
      <div className="palco">
        <div className="rg">
          <div>
            <h2 className="h2">Cada resposta vira um registro</h2>
            <ol>
              {passos.map((passo, i) => (
                <li className="on" key={passo}>
                  <span className="mo">{i + 1}</span>
                  {passo}
                </li>
              ))}
            </ol>
          </div>
          <div className="dir">
            <div className="pgc">
              <span className="cz">Maurício Alves recomenda</span>
              <h3>Continuar no DAS</h3>
              <div className="rb s1" />
              <div className="rb">Quero conversar</div>
              <div className="rb">Não se aplica</div>
            </div>
            <div className="fic">
              <header>
                <h3>Floricultura Nina</h3>
                <span className="cz">Histórico da ficha</span>
              </header>
              <div className="ln s3">
                <Resposta />
              </div>
              <div className="ln">
                <svg width="15" height="15" viewBox="0 0 14 14" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="7" cy="7" r="2.2" fill="currentColor" />
                </svg>
                <span>
                  <b>Abriu a página</b>
                  <small>no celular</small>
                </span>
                <small className="tn">
                  16/3/2027
                  <br />
                  8:12
                </small>
              </div>
              <div className="ln">
                <svg width="15" height="15" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M1.5 3h11v8h-11zM1.5 3.4 7 7.6l5.5-4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <span>
                  <b>Aviso criado</b>
                  <small>por Davi</small>
                </span>
                <small className="tn">
                  10/3/2027
                  <br />
                  9:20
                </small>
              </div>
            </div>
          </div>
        </div>
        <div className="fol" aria-hidden="true">
          <div className="f1">Concordo</div>
          <div className="f2">
            <span className="cz">Registro da resposta</span>
            <h3>Concordo</h3>
            <dl>
              <dt>Respondeu</dt>
              <dd>Nina Prado</dd>
              <dt>Empresa</dt>
              <dd>Floricultura Nina</dd>
              <dt>Quando</dt>
              <dd className="tn">17/3/2027, 10:32</dd>
              <dt>Recomendou</dt>
              <dd>Maurício Alves</dd>
            </dl>
          </div>
          <div className="f3">
            <div className="ln">
              <Resposta />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
