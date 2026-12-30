'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { contato, instagram, paginas, type Pagina } from '../config/links.ts';
import { site } from '../config/site.ts';

// A navbar fica branca quando o que está atrás dela é preto: marque esses blocos com data-tema="preto".
export function Navbar({ atual }: { atual?: Pagina | 'home' }) {
  const [aberto, setAberto] = useState(false);
  const [escura, setEscura] = useState(false);
  const barra = useRef<HTMLElement>(null);
  const alternar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let quadro = 0;
    const olhar = () => {
      quadro = 0;
      const n = barra.current;
      // com o menu aberto o que está atrás não é tocável: fica o tema de antes
      if (!n || n.classList.contains('aberta')) return;
      const atras = document
        .elementsFromPoint(window.innerWidth / 2, 44)
        .find((el) => !n.contains(el) && !el.closest('.cortina'));
      setEscura(atras?.closest('[data-tema]')?.getAttribute('data-tema') === 'preto');
    };
    const pedir = () => {
      quadro ||= requestAnimationFrame(olhar);
    };
    pedir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    // um palco avisa quando muda de cor sem a página rolar
    window.addEventListener('navbar:olhar', pedir);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      window.removeEventListener('navbar:olhar', pedir);
    };
  }, []);

  function mudar(abrir: boolean) {
    setAberto(abrir);
    document.documentElement.classList.toggle('menu-aberto', abrir);
    document.querySelectorAll('[data-atras-do-menu]').forEach((el) => el.toggleAttribute('inert', abrir));
    if (!abrir) alternar.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') mudar(false);
    };
    const largura = window.matchMedia('(min-width: 1100px)');
    const alargou = () => largura.matches && mudar(false);
    window.addEventListener('keydown', tecla);
    largura.addEventListener('change', alargou);
    return () => {
      window.removeEventListener('keydown', tecla);
      largura.removeEventListener('change', alargou);
    };
  }, [aberto]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('menu-aberto');
      document.querySelectorAll('[data-atras-do-menu]').forEach((el) => el.removeAttribute('inert'));
    },
    [],
  );

  return (
    <header ref={barra} className={['navbar', aberto && 'aberta', escura && 'escura'].filter(Boolean).join(' ')}>
      <Link href="/" className="navbar-marca" aria-current={atual === 'home' ? 'page' : undefined}>
        {site.nome}
      </Link>
      <nav className="navbar-caixa" aria-label="Principal">
        {paginas.map((p) => {
          const Ir = 'astro' in p ? 'a' : Link;
          return (
            <Ir key={p.id} href={p.href} className="navbar-item" aria-current={atual === p.id ? 'page' : undefined}>
              {p.rotulo}
            </Ir>
          );
        })}
        <Link href={contato.href} className="navbar-contato">
          {contato.rotulo}
        </Link>
      </nav>
      <button
        type="button"
        ref={alternar}
        className="navbar-menu"
        aria-expanded={aberto}
        aria-controls="cortina"
        onClick={() => mudar(!aberto)}
      >
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav className="cortina" id="cortina" aria-label="Menu" inert={!aberto}>
        {paginas.map((p) => {
          const Ir = 'astro' in p ? 'a' : Link;
          return (
            <Ir
              key={p.id}
              href={p.href}
              className="cortina-item"
              aria-current={atual === p.id ? 'page' : undefined}
              onClick={() => mudar(false)}
            >
              {p.rotulo}
            </Ir>
          );
        })}
        <Link href={contato.href} className="bt invertido" onClick={() => mudar(false)}>
          {contato.rotulo}
        </Link>
        <div className="cortina-pe">
          <a href={instagram} rel="noopener">
            Instagram
          </a>
          <Link href="/privacidade" onClick={() => mudar(false)}>
            Privacidade
          </Link>
        </div>
      </nav>
    </header>
  );
}
