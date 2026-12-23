'use client';

import { useRef, useState } from 'react';
import { gsap, menosMovimento } from '../lib/gsap.ts';
import { faltam, fila, type NaFila } from '../lib/cobranca.ts';
import { Botao } from './Botao.tsx';
import { Check, DeNovo } from './icones.tsx';
import { Padaria } from './Padaria.tsx';

type Etapa = 'escolher' | 'aberta' | 'pulando' | 'fim';

const total = faltam.length + 1;

function Foto({ cliente }: { cliente: NaFila }) {
  if (cliente.sigla === 'PE') return <Padaria className="cartao-foto" />;
  return <span className="cartao-foto inicial">{cliente.sigla}</span>;
}

export function FilaDeCobranca() {
  const [indice, setIndice] = useState(0);
  const [etapa, setEtapa] = useState<Etapa>('escolher');
  const cartao = useRef<HTMLDivElement>(null);
  const atual = fila[indice]!;
  const depois = fila.slice(indice + 1);
  const restam = total - indice - 1;
  const ocupado = etapa !== 'escolher';

  function trocar(espera: number) {
    const conteudo = cartao.current?.querySelectorAll('.cartao-topo, .balao-cobranca');
    if (!conteudo) return;
    const duracao = menosMovimento() ? 0 : 0.28;
    const ultimo = indice === fila.length - 1;
    gsap
      .timeline({ delay: espera })
      .to(conteudo, { x: -36, opacity: 0, duration: duracao, ease: 'power2.in', stagger: duracao / 6 })
      .call(() => {
        setEtapa(ultimo ? 'fim' : 'escolher');
        if (!ultimo) setIndice(indice + 1);
      })
      .fromTo(conteudo, { x: 36 }, { x: 0, opacity: 1, duration: duracao, ease: 'power2.out', stagger: duracao / 6, immediateRender: false });
  }

  function abrir() {
    setEtapa('aberta');
    if (!menosMovimento()) {
      gsap.fromTo('.balao-cobranca', { y: 0 }, { y: -8, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 });
    }
    trocar(1.4);
  }

  function pular() {
    setEtapa('pulando');
    trocar(0);
  }

  return (
    <>
      <div className="cartao" ref={cartao} data-etapa={etapa}>
        <div className="cartao-topo">
          <Foto cliente={atual} />
          <div aria-live="polite">
            <p className="cartao-nome">{atual.cliente}</p>
            <p className="apagado">{atual.detalhe}</p>
          </div>
          <p className="cartao-conta">
            {indice + 1} de {total}
            <small className="conta-exemplo so-largo">Exemplo</small>
          </p>
        </div>
        <div className="balao-cobranca">
          <p>
            Oi{atual.contato && `, ${atual.contato}`}! Aqui é da Contabilidade Modelo. Falta a sua resposta sobre o
            regime do Simples. É só abrir e tocar em uma das três opções:
          </p>
          <p className="link-falso">
            <span className="so-largo">link do aviso: {atual.cliente}</span>
            <span className="so-celular">link do seu aviso</span>
          </p>
        </div>
        <div className="cartao-acoes">
          <Botao tipo="acao" aoTocar={abrir} parado={ocupado} icone={etapa === 'aberta' ? <Check /> : undefined}>
            {etapa === 'aberta' ? 'Conversa aberta' : 'Abrir no WhatsApp'}
          </Botao>
          <button type="button" className="pular" onClick={pular} disabled={ocupado}>
            Pular
          </button>
        </div>
        <div className="fila">
          <p className="apagado so-desktop">A seguir</p>
          <ul>
            {depois.slice(0, 3).map((f) => (
              <li key={f.sigla}>
                {f.cliente}
                <span className={`etiqueta tom-${f.tom}`}>{f.situacao}</span>
              </li>
            ))}
          </ul>
          <p className="apagado so-desktop">mais {restam - Math.min(3, depois.length)} na fila</p>
          <p className="apagado ate-desktop">mais {restam - Math.min(2, depois.length)} na fila</p>
        </div>
        {etapa === 'fim' && (
          <div className="cartao-fim">
            <p className="cartao-nome">E assim até o último dos {total}.</p>
            <p className="apagado">Quem já respondeu nem aparece na fila.</p>
            <button
              type="button"
              className="pular"
              onClick={() => {
                setIndice(0);
                setEtapa('escolher');
              }}
            >
              <DeNovo /> Ver de novo
            </button>
          </div>
        )}
      </div>
      <p className="depois so-celular" aria-hidden="true">
        {depois[0] ? `Depois: ${depois[0].cliente} e mais ${restam - 1}` : `Depois: mais ${restam}`}
        <small>Exemplo</small>
      </p>
    </>
  );
}
