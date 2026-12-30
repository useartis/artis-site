'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { contato } from '../../config/links.ts';
import { planoPara, precos, semValor } from '../../config/planos.ts';
import { cabe, fontesProntas, tinta } from '../../lib/medida.ts';

const MINIMO = 10;
const MAXIMO = 400;
const naBarra = (n: number) => ((n - MINIMO) / (MAXIMO - MINIMO)) * 100;
const reais = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const valores = [...precos.planos.map((p) => (precos.confirmados ? `R$ ${p.valor}` : semValor)), 'Conversa'];

export function Escolha() {
  const [empresas, setEmpresas] = useState(80);
  const [anima, setAnima] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const plano = planoPara(empresas);
  const escolhido = plano ? precos.planos.indexOf(plano) : precos.planos.length;

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    let vivo = true;
    let quadro = 0;
    // cada número ocupa a largura toda, até o limite da altura da tela
    const medir = () => {
      const numeros = [...el.children] as HTMLElement[];
      numeros.forEach((n, i) => {
        const texto = n.textContent;
        const teto = window.innerWidth > 1099 ? window.innerHeight * 0.45 : 999;
        const f = Math.min(cabe(texto, el.clientWidth * (i < precos.planos.length ? 0.96 : 1)), teto);
        n.style.fontSize = `${f}px`;
        n.style.marginLeft = `${(-tinta(texto).l * f) / 100}px`;
      });
    };
    fontesProntas().then(() => {
      if (!vivo) return;
      medir();
      window.addEventListener('resize', medir);
      quadro = requestAnimationFrame(() => setAnima(true));
    });
    return () => {
      vivo = false;
      cancelAnimationFrame(quadro);
      window.removeEventListener('resize', medir);
    };
  }, []);

  return (
    <section className="sec escolha">
      <h1 className="t">
        <label htmlFor="empresas">
          Quantas empresas o seu
          <br />
          escritório atende?
        </label>
      </h1>
      <div ref={caixa} className={['num', anima && 'anima', !precos.confirmados && 'estudo'].filter(Boolean).join(' ')} aria-live="polite">
        {valores.map((valor, i) => (
          <p key={precos.planos[i]?.nome ?? valor} aria-hidden={i !== escolhido} style={{ transform: `translateY(${(i - escolhido) * 110}%)` }}>
            {valor}
          </p>
        ))}
      </div>
      <input
        id="empresas"
        type="range"
        min={MINIMO}
        max={MAXIMO}
        step={10}
        value={empresas}
        aria-valuetext={`${empresas} empresas`}
        style={{ '--p': `${naBarra(empresas)}%` } as React.CSSProperties}
        onChange={(e) => setEmpresas(Number(e.target.value))}
      />
      <div className="marcas" aria-hidden="true">
        {precos.planos.map((p) => (
          <span key={p.nome} style={{ left: `calc(${naBarra(p.ate)}% + ${26 - naBarra(p.ate) * 0.52}px)` }}>
            {p.ate}
          </span>
        ))}
      </div>
      <div className="conta">
        <p className="t">
          {empresas} empresas.{' '}
          {plano ? (
            <>
              <span>Plano {plano.nome}.</span>
              {precos.confirmados && (
                <>
                  <br />
                  {reais(plano.valor / empresas)} por empresa no mês.
                </>
              )}
            </>
          ) : (
            <>
              <br />
              Acima de {precos.planos[1].ate}, a gente conversa.
            </>
          )}
        </p>
        <Link href={contato.href} className="bt">
          {contato.rotulo}
        </Link>
      </div>
    </section>
  );
}
