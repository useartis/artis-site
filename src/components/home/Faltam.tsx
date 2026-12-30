import { Tela } from '../Tela.tsx';

export function Faltam() {
  return (
    <section className="cena" id="faltam" data-esc="0" aria-label="Uma resposta tira um cliente da lista: de 34 para 33">
      <div className="palco" data-esc="0">
        <div className="brk" />
        <div className="pls2" aria-hidden="true">
          <span className="pF">Faltam</span>
          <span className="pN">
            3
            <span className="dg">
              <i>4</i>
              <i>3</i>
            </span>
          </span>
        </div>
        <button type="button" className="cel" disabled aria-label="Responder no lugar da Floricultura Nina">
          <span className="bot" />
          <span className="tl">
            <span className="hr">
              <span>10:32</span>
              <i />
              <span>
                <svg viewBox="0 0 70 13" fill="currentColor">
                  <path d="M0 9.2a1 1 0 0 1 1-1h1.2a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zM5 6.5a1 1 0 0 1 1-1h1.2a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM10 3.8a1 1 0 0 1 1-1h1.2a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H11a1 1 0 0 1-1-1zM15 1a1 1 0 0 1 1-1h1.2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1z" />
                  <path d="M24 4.4a11 11 0 0 1 15 0M26.7 7.4a7 7 0 0 1 9.6 0" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M31.5 13 29 10.300a3.7 3.7 0 0 1 5 0z" />
                  <rect x="45.5" y=".5" width="21" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".4" />
                  <rect x="47.2" y="2.2" width="17.6" height="8.6" rx="2.2" />
                  <path d="M68 4.500v4a2.2 2.2 0 0 0 0-4z" opacity=".5" />
                </svg>
              </span>
            </span>
            <Tela className="i1" nome="nina" />
            <span className="aper" />
            <span className="i2w">
              <Tela className="i2" nome="nina-ok" />
            </span>
            <span className="ini" />
            <span className="dedo" />
          </span>
        </button>
      </div>
    </section>
  );
}
