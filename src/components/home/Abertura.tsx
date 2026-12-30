import { filme } from '../../config/midia.ts';
import { site } from '../../config/site.ts';
import { Concordou } from '../icones.tsx';

export function Abertura() {
  return (
    <section className="cena clara" id="abre">
      <div className="palco">
        <div className="pal" aria-hidden="true">
          <span>{site.nome}</span>
        </div>
        <div className="car r">
          <small>Maurício recomenda</small>
          <b>Regime regular</b>
          <small>Clínica Sorriso</small>
        </div>
        <div className="vid" role="img" aria-label={filme.rotulo}>
          {filme.capitulos.map((capitulo, i) => {
            const { computador, celular } = filme.quadro(capitulo);
            return (
              <picture className={i ? 'q' : 'q on'} key={capitulo}>
                <source type="image/avif" media={`(max-width:${filme.celularAte}px)`} srcSet={`${celular}.avif`} />
                <source type="image/avif" srcSet={`${computador}.avif`} />
                <source media={`(max-width:${filme.celularAte}px)`} srcSet={`${celular}.webp`} />
                <img src={`${computador}.webp`} alt="" fetchPriority={i ? 'low' : 'high'} loading={i ? 'lazy' : undefined} />
              </picture>
            );
          })}
        </div>
        <div className="car c">
          <span className="st">
            <Concordou />
            Resposta
          </span>
          <b>Concordo</b>
          <small>Lia Souza</small>
          <small>Clínica Sorriso</small>
          <small className="tn">17/3/2027, 10:28</small>
        </div>
        <div className="ctl">
          <button type="button" className="pz" aria-label="Pausar vídeo">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path className="p" d="M4 3h3.4v12H4zM10.6 3H14v12h-3.4z" />
              <path className="t" d="M5 2.6 15 9 5 15.4z" />
            </svg>
          </button>
          <div className="cap-v">
            {filme.capitulos.map((capitulo) => (
              <button type="button" key={capitulo}>
                {capitulo}
                <i />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
