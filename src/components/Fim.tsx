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
      </div>
      <form className="fo">
        <Titulo className="tf">Conte como é o seu escritório.</Titulo>
        <a className="sem-js bt in" href={`mailto:${email}`}>
          Escreva para {email}
        </a>
        {campos.map((c) => (
          <div className="cpo" key={c.id}>
            <label htmlFor={`f-${c.id}`}>{c.rotulo}</label>
            <input
              id={`f-${c.id}`}
              data-r={c.rotulo}
              autoComplete={c.preenche}
              inputMode={c.id === 'empresas' ? 'numeric' : undefined}
              maxLength={80}
            />
          </div>
        ))}
        <fieldset className="ops">
          <legend>Como avisa os clientes hoje?</legend>
          <div>
            {avisosDeHoje.map((aviso) => (
              <label key={aviso}>
                <input type="radio" name="hoje" value={aviso} />
                {aviso}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="env">
          <a className="bt" href={`mailto:${email}`}>
            Abrir no meu e-mail
          </a>
          <p>A mensagem já vai pronta. Só sai quando você enviar.</p>
        </div>
      </form>
    </section>
  );
}
