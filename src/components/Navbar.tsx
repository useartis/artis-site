import { destaqueDoMenu } from '../config/midia.ts';
import { precos } from '../config/planos.ts';
import { contato, instagram, paginas, type Pagina } from '../config/links.ts';
import { liberado } from '../config/publicacao.ts';
import { site } from '../config/site.ts';

// Barra e menu de tela cheia. Sem hooks: o Astro usa o mesmo componente; o movimento está em lib/pagina.ts.
export function Navbar({ atual, fala = contato.href }: { atual?: Pagina | 'home'; fala?: string }) {
  const corrente = (id: Pagina | 'home') => (atual === id ? 'page' : undefined);

  return (
    <>
      <header className="nav">
        <div>
          <ul>
            {paginas.map((p) => (
              <li key={p.id}>
                <a className="p" href={p.href} aria-current={corrente(p.id)}>
                  {p.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <a className="mc" href="/" aria-label={`${site.nome}, início`}>
            {site.nome.slice(0, 1)}
            <span className="mcr">
              <span>{site.nome.slice(1)}</span>
            </span>
            <span className="mcp">
              <span>.</span>
            </span>
          </a>
          <div className="di">
            <a className="bt so-g" href={fala} data-fala>
              {contato.rotulo}
            </a>
            <button type="button" className="mb" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>
      <div className="menu" id="menu" inert>
        <div>
          <div className={liberado.blog ? 'mca' : 'mca sem-blog'}>
            <a href="/como-funciona">
              <span className="cel-m">
                <img src="/telas/nina.webp" alt="" loading="lazy" />
              </span>
              <span className="mo">Como funciona</span>
              <b>O cliente responde no celular</b>
            </a>
            {liberado.blog && (
              <a className="blg" href={destaqueDoMenu.href}>
                <span className="cap">
                  <img src={destaqueDoMenu.capa} alt="" loading="lazy" />
                </span>
                <span className="mo">Blog</span>
                <b>{destaqueDoMenu.titulo}</b>
              </a>
            )}
            <a className="doc" href="/documentacao">
              <span className="cap">
                <img src="/telas/mesa.webp" alt="" loading="lazy" />
              </span>
              <span className="mo">Documentação</span>
              <b>Do primeiro aviso ao registro</b>
            </a>
            <a className="cla" href="/planos">
              <span className="nb">
                {precos.planos.map((plano) => (
                  <span key={plano.nome}>
                    {plano.ate}
                    <small>empresas</small>
                  </span>
                ))}
              </span>
              <span className="mo">Planos</span>
              <b>Dois tamanhos</b>
            </a>
          </div>
          <nav className="mli" aria-label="Menu">
            <ul className="gr">
              {[{ id: 'home', rotulo: 'Início', href: '/' } as const, ...paginas].map((p, i) => (
                <li key={p.id} style={{ ['--i' as string]: i }}>
                  <a href={p.href} aria-current={corrente(p.id)}>
                    {p.rotulo}
                  </a>
                </li>
              ))}
              <li style={{ ['--i' as string]: paginas.length + 1 }}>
                <a href={fala} data-fala>
                  {contato.rotulo}
                </a>
              </li>
            </ul>
            <div className="pq">
              <a href="/privacidade">Privacidade</a>
              <a href="/termos">Termos</a>
              <a href={instagram} rel="noopener">
                Instagram
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
