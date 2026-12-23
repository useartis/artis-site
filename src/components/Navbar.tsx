'use client';

import { useEffect, useRef, useState } from 'react';
import { cenas, type Tema } from '../lib/cenas.ts';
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

type Secao = (typeof itens)[number]['rotulo'];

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
      { rotulo: 'IA pelo celular', alvo: 'ia', nota: 'em estudo' },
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

type Posicao = { acima: Tema; abaixo: Tema; corte: number; secao: Secao | null };

const inicio: Posicao = { acima: 'branco', abaixo: 'branco', corte: 0, secao: null };

function medir(altura: number): Posicao {
  const elementos = cenas.map((cena) => ({ cena, el: document.querySelector(`[data-cena="${cena.id}"]`) }));
  // cenas se sobrepõem: vale a última que já passou de y
  const na = (y: number) =>
    elementos.findLast(({ el }) => el && el.getBoundingClientRect().top < y + 1) ?? elementos[0];
  const acima = na(0);
  const abaixo = na(altura);
  const seguinte = acima && elementos[elementos.indexOf(acima) + 1];
  const limite = seguinte?.el?.getBoundingClientRect().top ?? altura;
  return {
    acima: acima?.cena.tema ?? 'branco',
    abaixo: abaixo?.cena.tema ?? 'branco',
    corte: Math.max(0, Math.min(altura, limite)),
    secao: na(window.innerHeight / 2)?.cena.secao ?? null,
  };
}

export function Navbar({ pagina }: { pagina: 'home' | 'texto' }) {
  const [posicao, setPosicao] = useState<Posicao>(inicio);
  const [aberto, setAberto] = useState(false);
  const [lista, setLista] = useState<string | null>('escritorio');
  const barra = useRef<HTMLElement>(null);
  const alternar = useRef<HTMLButtonElement>(null);
  const raiz = pagina === 'home' ? '' : '/';

  useEffect(() => {
    if (pagina !== 'home') return;
    const atualizar = () => {
      const altura = barra.current?.offsetHeight ?? 0;
      const fim = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--progresso', String(fim > 0 ? window.scrollY / fim : 0));
      const nova = medir(altura);
      setPosicao((atual) =>
        atual.acima === nova.acima &&
        atual.abaixo === nova.abaixo &&
        atual.corte === nova.corte &&
        atual.secao === nova.secao
          ? atual
          : nova,
      );
    };
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    return () => {
      window.removeEventListener('scroll', atualizar);
      window.removeEventListener('resize', atualizar);
    };
  }, [pagina]);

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

  const secao = aberto ? null : posicao.secao;
  const temaDeCima = aberto ? 'branco' : posicao.acima;
  const dividida = !aberto && posicao.acima !== posicao.abaixo;

  const conteudo = (interativa: boolean) => (
    <>
      <div className="navbar-marca">
        <a href={pagina === 'home' ? '#abertura' : '/'} className="navbar-nome">
          <Logo />
        </a>
        {secao && <span className="navbar-secao">{secao}</span>}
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
          ref={interativa ? alternar : undefined}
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
      <header className="navbar" data-tema={temaDeCima} ref={barra}>
        {conteudo(true)}
        {pagina === 'home' && <span className="progresso" aria-hidden="true" />}
      </header>
      {dividida && (
        <div
          className="navbar navbar-copia"
          data-tema={posicao.abaixo}
          style={{ clipPath: `inset(${posicao.corte}px 0 0 0)` }}
          aria-hidden="true"
          inert
        >
          {conteudo(false)}
          <span className="progresso" />
        </div>
      )}
      <div className="menu" data-aberto={aberto}>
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
                      {'nota' in link && <span className="menu-nota">{link.nota}</span>}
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
