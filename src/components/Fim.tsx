import { contato } from '../config/links.ts';
import { site } from '../config/site.ts';
import { avisosDeHoje, campos } from '../lib/contato.ts';
import { texto } from '../lib/pendencias.ts';

// O "A." e o formulário. O site não envia nem guarda nada: monta a mensagem no e-mail da pessoa.
export function Fim({ aberto = false }: { aberto?: boolean }) {
  const email = texto(site.email);
  const Titulo = aberto ? 'h1' : 'h2';

  return (
    <section className={aberto ? 'fim esc on' : 'fim esc'} id="falar" data-esc="1" data-email={email}>
      <div className="a">
        <b aria-hidden="true">A.</b>
        <button type="button" className="bt in" data-fala>
          {contato.rotulo}
        </button>
      </div>
      <form className="fo">
        <Titulo className="tf">Conte como é o seu escritório.</Titulo>
        <a className="sem-js bt in" href={`mailto:${email}`}>
          Escreva para {email}
        </a>
        <div className="de">
          <i />
          <span role="status">Preencha o que quiser.</span>
          <button type="button">Ver exemplo</button>
        </div>
        {campos.map((c) => (
          <div className="cpo" key={c.id}>
            <label htmlFor={`f-${c.id}`}>{c.rotulo}</label>
            <input
              id={`f-${c.id}`}
              data-r={c.rotulo}
              data-exemplo={c.exemplo}
              autoComplete={c.preenche}
              inputMode={c.id === 'empresas' ? 'numeric' : undefined}
              maxLength={80}
            />
          </div>
        ))}
        <fieldset className="ops">
          <legend>Como o seu escritório avisa os clientes hoje?</legend>
          <div>
            {avisosDeHoje.map((aviso) => (
              <label key={aviso}>
                <input type="radio" name="hoje" value={aviso} />
                <i />
                {aviso}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="env">
          <a className="bt" aria-disabled="true" role="link" tabIndex={0}>
            Abrir no meu e-mail
          </a>
          <p>
            Abre o seu e-mail com a mensagem pronta.
            <br />
            Só vai quando você enviar.
          </p>
        </div>
      </form>
    </section>
  );
}
