import { Concordou, NaoAbriu } from '../icones.tsx';

const naMesa = [
  'Oficina do Beto',
  'Mercado Silva',
  'Casa das Tintas',
  'Papelaria Sol',
  'Auto Peças Rui',
  'Doceria Mel',
  'Chaveiro Lima',
  'Padaria Norte',
  'Vidros Alfa',
  'Lava Rápido Dez',
  'Móveis Ipê',
];

// O HTML sai no estado final da demonstração; lib/home.ts volta ao começo para encenar.
export function Cobre() {
  return (
    <section className="sec w clara" id="cobre">
      <div className="cbt">
        <h2 className="h2">Cobre só quem falta</h2>
        <button type="button" className="bt cl dnv">
          Ver de novo
        </button>
      </div>
      <div className="jan con" aria-label="Demonstração: abrir a conversa no WhatsApp, a pessoa envia, o cliente responde na página e a lista diminui">
        <div className="jl">
          <header>
            <h3>
              <span className="dgn">
                3
                <span className="dg" aria-hidden="true">
                  <i>3</i>
                  <i>2</i>
                </span>
              </span>{' '}
              na mesa
            </h3>
            <span className="cz">sem resposta primeiro</span>
          </header>
          <ul>
            {naMesa.map((nome, i) => (
              <li className={['li', i === 0 && 'sai', i === 1 && 'at'].filter(Boolean).join(' ')} key={nome}>
                <div>
                  <div>
                    <b>{nome}</b>
                    <span className="tro">
                      <span className="st">
                        <NaoAbriu />
                        Não abriu
                      </span>
                      <span className="st">
                        <Concordou />
                        Concordo
                      </span>
                    </span>
                    <small>aviso há 7 dias</small>
                    <span className="ab1">
                      <span>
                        <span className="bt">Abrir no WhatsApp</span>
                      </span>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="jc">
          <div className="wt">
            <span>WhatsApp da Paula</span>
            <i />
          </div>
          <header className="den">
            <span className="av">BA</span>
            <span>
              <b>Beto Assis</b>
              <small>Oficina do Beto</small>
            </span>
          </header>
          <div className="fl2">
            <div className="ba eu a0 v">
              Oi, Beto! A recomendação do Maurício está nesta página.<small>10/3, 9:20</small>
            </div>
            <div className="ba eu a1 v">
              Oi, Beto! Falta só a sua resposta. Consegue ver hoje?<small>10:41</small>
            </div>
          </div>
          <div className="es">
            <p />
            <span className="bt">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 15V3M4 8l5-5 5 5" />
              </svg>
            </span>
          </div>
        </div>
        <svg className="cur" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3v16.5l4.3-4.1 2.7 6.1 3-1.3-2.7-6H18z" fill="#0a0a0a" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
