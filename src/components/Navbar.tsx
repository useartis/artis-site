'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { cenas, type Tema } from '../lib/cenas.ts';
import { gsap, menosMovimento, ScrollTrigger } from '../lib/gsap.ts';
import { Fechar, Lista, Mais, Menos, SetaDireita } from './icones.tsx';
import { Logo } from './Logo.tsx';

const itens = [
  { rotulo: 'Problema', alvo: 'carteira' },
  { rotulo: 'Painel', alvo: 'painel' },
  { rotulo: 'Cobrança', alvo: 'cobranca' },
  { rotulo: 'Resposta', alvo: 'resposta' },
  { rotulo: 'Histórico', alvo: 'historico' },
  { rotulo: 'IA', alvo: 'ia' },
] as const;

const listas = [
  {
    id: 'problema',
    titulo: 'O problema',
    links: [
      { rotulo: 'O aviso que ninguém viu', alvo: 'abertura' },
      { rotulo: 'A carteira inteira', alvo: 'carteira' },
      { rotulo: 'Os números e as fontes', alvo: 'numeros' },
    ],
  },
  {
    id: 'escritorio',
    titulo: 'No escritório',
    links: [
      { rotulo: 'Painel de respostas', alvo: 'painel' },
      { rotulo: 'Cobrança pelo WhatsApp', alvo: 'cobranca' },
      { rotulo: 'IA pelo celular', alvo: 'ia' },
    ],
  },
  {
    id: 'cliente',
    titulo: 'Seu cliente',
    links: [
      { rotulo: 'Abre no celular', alvo: 'resposta' },
      { rotulo: 'Resposta sem senha', alvo: 'resposta' },
      { rotulo: 'Histórico em PDF', alvo: 'historico' },
    ],
  },
] as const;

const noClaro = {
  '--cor': 'var(--preto)',
  '--borda': 'var(--linha)',
  '--fraco': 'var(--cinza)',
  '--botao': 'var(--preto)',
  '--botao-texto': 'var(--branco)',
  '--botao-ativo': '#3a3934',
  '--menu-borda': '#c9c3b2',
};

const noEscuro: typeof noClaro = {
  '--cor': 'var(--branco)',
  '--borda': 'var(--linha-escura)',
  '--fraco': 'var(--cinza-no-escuro)',
  '--botao': 'var(--branco)',
  '--botao-texto': 'var(--preto)',
  '--botao-ativo': 'var(--bege-escuro)',
  '--menu-borda': '#4a4945',
};

const cores = {
  branco: { '--fundo': 'var(--branco)', ...noClaro },
  bege: { '--fundo': 'var(--bege)', ...noClaro },
  'bege-escuro': { '--fundo': 'var(--bege-escuro)', ...noClaro },
  preto: { '--fundo': 'var(--preto)', ...noEscuro },
} satisfies Record<Tema, Record<`--${string}`, string>>;

// O GSAP não interpola var() dentro de outra variável: precisa da cor pronta.
function coresProntas(tema: Tema): Record<string, string> {
  const raiz = getComputedStyle(document.documentElement);
  return Object.fromEntries(
    Object.entries(cores[tema]).map(([nome, cor]) => [nome, cor.replace(/^var\((.+)\)$/, (_, v) => raiz.getPropertyValue(v))]),
  );
}

export function Navbar({ pagina }: { pagina: 'home' | 'texto' }) {
  const [noTopo, setNoTopo] = useState(0);
  const [aberto, setAberto] = useState(false);
  const [lista, setLista] = useState<string | null>('escritorio');
  const barra = useRef<HTMLElement>(null);
  const progresso = useRef<HTMLSpanElement>(null);
  const rotulo = useRef<HTMLSpanElement>(null);
  const alternar = useRef<HTMLButtonElement>(null);
  const raiz = pagina === 'home' ? '' : '/';
  const cena = aberto || pagina !== 'home' ? null : cenas[noTopo];
  const tema = cena?.tema ?? 'branco';
  const secao = cena?.secao ?? null;

  useEffect(() => {
    if (pagina !== 'home') return;
    const contexto = gsap.context(() => {
      cenas.slice(1).forEach(({ id }, anterior) => {
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: () => `top ${barra.current?.offsetHeight ?? 0}px`,
          onEnter: () => setNoTopo(anterior + 1),
          onLeaveBack: () => setNoTopo(anterior),
        });
      });
      gsap.to(progresso.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#conteudo', start: 'top top', endTrigger: '#conversa', end: 'top top', scrub: true },
      });
    });
    return () => contexto.revert();
  }, [pagina]);

  useEffect(() => {
    gsap.to(barra.current, { ...coresProntas(tema), duration: menosMovimento() ? 0 : 0.3, ease: 'power1.inOut', overwrite: true });
  }, [tema]);

  useLayoutEffect(() => {
    if (!secao || menosMovimento()) return;
    const entrada = gsap.from(rotulo.current, { autoAlpha: 0, x: -8, duration: 0.3 });
    return () => {
      entrada.revert();
    };
  }, [secao]);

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
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [aberto]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('menu-aberto');
      document.querySelectorAll('[data-atras-do-menu]').forEach((el) => el.removeAttribute('inert'));
    },
    [],
  );

  const conteudo = (
    <>
      <div className="navbar-marca">
        <a href={pagina === 'home' ? '#abertura' : '/'} className="navbar-nome">
          <Logo />
        </a>
        {secao && (
          <span className="navbar-secao" ref={rotulo}>
            {secao}
          </span>
        )}
      </div>
      <nav className="navbar-itens" aria-label="Seções">
        {itens.map((item) => (
          <a
            key={item.alvo}
            href={`${raiz}#${item.alvo}`}
            data-rotulo={item.rotulo}
            aria-current={secao === item.rotulo ? 'location' : undefined}
          >
            {item.rotulo}
          </a>
        ))}
      </nav>
      <div className="navbar-acoes">
        <a href={`${raiz}#conversa`} className="navbar-pilula" onClick={aberto ? () => mudar(false) : undefined}>
          <span className="so-largo">Falar do meu escritório</span>
          <span className="so-celular">Conversar</span>
        </a>
        <button
          type="button"
          className="navbar-menu"
          ref={alternar}
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => mudar(!aberto)}
        >
          {aberto ? <Fechar tamanho={22} /> : <Lista tamanho={22} />}
        </button>
      </div>
    </>
  );

  return (
    <>
      <header className="navbar" data-tema={tema} style={cores.branco as CSSProperties} ref={barra}>
        {conteudo}
        {pagina === 'home' && <span className="progresso" aria-hidden="true" ref={progresso} />}
      </header>
      <div className="menu" data-aberto={aberto} inert={!aberto}>
        <button type="button" className="menu-fundo" tabIndex={-1} aria-hidden="true" onClick={() => mudar(false)} />
        <nav className="menu-painel" id="menu" aria-label="Menu">
          {listas.map((grupo) => (
            <div className="menu-lista" key={grupo.id} data-expandida={lista === grupo.id}>
              <p className="menu-titulo so-largo">{grupo.titulo}</p>
              <button
                type="button"
                className="menu-titulo so-celular"
                aria-expanded={lista === grupo.id}
                onClick={() => setLista(lista === grupo.id ? null : grupo.id)}
              >
                {grupo.titulo}
                {lista === grupo.id ? <Menos tamanho={22} /> : <Mais tamanho={22} />}
              </button>
              <ul>
                {grupo.links.map((link) => (
                  <li key={link.rotulo}>
                    <a href={`${raiz}#${link.alvo}`} onClick={() => mudar(false)}>
                      {link.rotulo}
                      <SetaDireita tamanho={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
