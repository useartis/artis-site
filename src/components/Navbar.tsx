import { destaqueDoMenu } from '../config/midia.ts';
import { precos } from '../config/planos.ts';
import { contato, instagram, paginas, type Pagina } from '../config/links.ts';
import { liberado } from '../config/publicacao.ts';
import { site } from '../config/site.ts';

function Legenda({ secao, titulo }: { secao: string; titulo: string }) {
  return (
    <span className="lg">
      <span className="mo">{secao}</span>
      <b>{titulo}</b>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 12 12 4M5.5 4H12v6.5" />
      </svg>
    </span>
  );
}

// Um risco por empresa, 25 por linha: o tamanho do plano aparece no desenho.
function Riscos({ quantos }: { quantos: number }) {
  const linhas = Math.ceil(quantos / 25);
  const d = Array.from({ length: quantos }, (_, i) => `M${(i % 25) * 4 + 1} ${Math.floor(i / 25) * 10}v7`).join('');
  return (
    <svg className="ri" viewBox={`0 0 98 ${linhas * 10 - 3}`} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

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
            <a className="com" href="/como-funciona" style={{ ['--i' as string]: 0 }}>
              <Legenda secao="Como funciona" titulo="O cliente responde no celular" />
              <span className="im">
                <img src="/telas/nina.webp" alt="" loading="lazy" />
              </span>
            </a>
            {liberado.blog && (
              <a className="blg" href={destaqueDoMenu.href} style={{ ['--i' as string]: 1 }}>
                <Legenda secao="Blog" titulo={destaqueDoMenu.titulo} />
                <span className="im">
                  <img src={destaqueDoMenu.capa} alt="" loading="lazy" />
                </span>
              </a>
            )}
            <a className="doc" href="/documentacao" style={{ ['--i' as string]: 2 }}>
              <Legenda secao="Documentação" titulo="Do primeiro aviso ao registro" />
              <span className="im">
                <img src="/telas/mesa.webp" alt="" loading="lazy" />
              </span>
            </a>
            <a className="cla" href="/planos" style={{ ['--i' as string]: 3 }}>
              <Legenda secao="Planos" titulo="Dois tamanhos" />
              <span className="nb">
                {precos.planos.map((plano) => (
                  <span key={plano.nome}>
                    {plano.ate}
                    <small>empresas</small>
                    <Riscos quantos={plano.ate} />
                  </span>
                ))}
              </span>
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
              <li className="fal" style={{ ['--i' as string]: paginas.length + 1 }}>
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
