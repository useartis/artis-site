'use client';

import { useEffect, useRef } from 'react';
import { cabe, fontesProntas, tinta } from '../../lib/medida.ts';
import { Icone, respostas } from '../Fone.tsx';

const muda = [
  ['Avisar', 'Uma mensagem escrita para cada cliente.', 'Um aviso vira uma página para cada cliente.'],
  ['Explicar', 'A mesma explicação, de novo, por telefone.', 'A sua recomendação chega por escrito.'],
  ['Saber quem falta', 'Uma planilha à parte, conferida conversa por conversa.', 'A mesa mostra só quem ainda falta.'],
  ['Cobrar', 'Lembrar de cabeça quem ficou de responder.', 'Um botão abre a conversa. Quem envia é você.'],
  ['Guardar', 'Procurar o “pode ser” no meio das mensagens.', 'Nome, data e resposta no mesmo registro.'],
] as const;

const tituloDoMuda = 'O que muda.';

export function Muda() {
  const secao = useRef<HTMLElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const s = secao.current;
    const h = titulo.current;
    if (!s || !h) return;
    let vivo = true;
    // o título ocupa a largura inteira da seção
    const medir = () => {
      const estilo = getComputedStyle(s);
      const f = cabe(tituloDoMuda, s.clientWidth - 2 * parseFloat(estilo.paddingLeft));
      h.style.fontSize = `${f}px`;
      h.style.marginLeft = `${(-tinta(tituloDoMuda).l * f) / 100}px`;
    };
    fontesProntas().then(() => {
      if (!vivo) return;
      medir();
      window.addEventListener('resize', medir);
    });
    // cada frase sobe quando a linha aparece; o que já passou da tela fica parado
    const ver = new IntersectionObserver(
      (linhas) =>
        linhas.forEach((l) => {
          if (l.isIntersecting || l.boundingClientRect.top < 0) l.target.classList.remove('escondida');
        }),
      { rootMargin: '0px 0px -22% 0px' },
    );
    s.querySelectorAll('.muda-linha').forEach((linha) => {
      if (linha.getBoundingClientRect().top > window.innerHeight) linha.classList.add('escondida');
      ver.observe(linha);
    });
    return () => {
      vivo = false;
      ver.disconnect();
      window.removeEventListener('resize', medir);
    };
  }, []);

  return (
    <section ref={secao} className="sec" id="muda" data-tema="preto">
      <h2 ref={titulo} className="g">
        {tituloDoMuda}
      </h2>
      <div className="lh muda-cab">
        <span />
        <span>Uma rotina comum</span>
        <span>Com a Artis</span>
      </div>
      {muda.map(([acao, antes, depois]) => (
        <div className="lh muda-linha" key={acao}>
          <h3>{acao}</h3>
          <p className="muda-antes">{antes}</p>
          <p className="muda-depois">
            <span>{depois}</span>
          </p>
        </div>
      ))}
    </section>
  );
}

const ajuda = [
  {
    quem: 'Dono',
    linhas: ['Vê a carteira inteira em uma tela.', 'Sabe quem quer conversar antes de decidir.', 'Guarda a resposta de cada cliente.'],
    peca: (
      <div className="pn">
        <b>120 clientes</b>
        <div className="pn-barra" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="pn-numeros">
          <p className="t">
            86<span>já responderam</span>
          </p>
          <p className="t">
            34<span>faltam</span>
          </p>
        </div>
      </div>
    ),
  },
  {
    quem: 'Equipe',
    linhas: ['Cobra só quem não respondeu.', 'Vê os clientes que são de cada um.', 'Marca o que já foi feito na Receita.'],
    peca: (
      <div className="pn">
        <div className="pn-topo">
          <p className="t">Oficina do Beto</p>
          <span className="et">Não abriu</span>
        </div>
        <p className="pn-quando">Aviso criado há 7 dias</p>
        <p className="pn-fala">Oi, Beto! Falta só a sua resposta. Consegue ver hoje?</p>
        <span className="bt">Abrir conversa</span>
      </div>
    ),
  },
  {
    quem: 'Cliente',
    linhas: ['Lê a recomendação no celular.', 'Responde com um toque, sem criar senha.', 'Fica com o registro da resposta.'],
    peca: (
      <div className="pn">
        <b>Maurício recomenda</b>
        <p className="t pn-recomenda">Continuar no DAS</p>
        <div className="pn-respostas">
          {(['c', 'l', 'n'] as const).map((r) => (
            <span key={r} className={r === 'c' ? 'rp principal' : 'rp'}>
              {respostas[r]}
              <Icone resposta={r} />
            </span>
          ))}
        </div>
      </div>
    ),
  },
];

export function Ajuda() {
  return (
    <section className="sec" id="ajuda">
      <h2>Ajuda quem decide, quem cobra e quem responde.</h2>
      {ajuda.map((a) => (
        <div className="lh" key={a.quem}>
          <h3>{a.quem}</h3>
          <ul>
            {a.linhas.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          {a.peca}
        </div>
      ))}
    </section>
  );
}
