'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { respostas, TelaDoCliente, type Cliente, type Resposta } from '../Fone.tsx';
import { Palco, useLargo, type Quadro } from '../Palco.tsx';
import { cenas, prepararHome, telaDaResposta, type NomeDaPalavra, type Objeto } from './movimento.ts';
import './cenas.css';

const proxima: Record<Resposta, Resposta> = { c: 'l', l: 'n', n: 'c' };

const faltando = [
  ['Oficina do Beto', 'Beto Assis', 'Mudar para o regular'],
  ['Mercado Silva', 'Rosa Silva', 'Mudar para o regular'],
  ['Casa das Tintas', 'Alan Costa', 'Mudar para o regular'],
  ['Papelaria Sol', 'Ana Reis', 'Continuar no DAS'],
] as const;

const CALMO = '(prefers-reduced-motion: reduce)';

function assinarCalmo(avisar: () => void) {
  const m = window.matchMedia(CALMO);
  m.addEventListener('change', avisar);
  return () => m.removeEventListener('change', avisar);
}

function Palavra({ nome, children, como: Tag = 'p' }: { nome: NomeDaPalavra; children: string; como?: 'h1' | 'p' }) {
  return (
    <Tag className="w g" data-palavra={nome}>
      {children}
    </Tag>
  );
}

function Peca({ nome, children }: { nome: Objeto; children: React.ReactNode }) {
  return (
    <div className={`o o-${nome}`} data-o={nome}>
      {children}
    </div>
  );
}

export function Cenas() {
  const largo = useLargo();
  const [resposta, setResposta] = useState<Resposta>('c');
  const calmo = useSyncExternalStore(
    assinarCalmo,
    () => window.matchMedia(CALMO).matches,
    () => true,
  );
  // o vídeo só é pedido em tela larga e com movimento; fora disso fica a imagem parada
  const comVideo = largo && !calmo;

  const preparar = useCallback(
    (palco: HTMLElement, quadro: Quadro) => prepararHome(palco, quadro, resposta === 'c', comVideo ? 'video' : 'img'),
    [resposta, comVideo],
  );

  useEffect(
    () => () => {
      document.documentElement.style.removeProperty('--marca');
      document.documentElement.style.removeProperty('--nav');
    },
    [],
  );

  const cliente: Cliente = {
    empresa: 'Floricultura Nina',
    pessoa: 'Nina Prado',
    hora: '10:32',
    quando: 'qua., 17/3, 10:32',
    quemRecomenda: 'Maurício Alves',
    titulo: largo ? (
      'Maurício Alves recomenda continuar'
    ) : (
      <>
        Maurício recomenda
        <br />
        continuar
      </>
    ),
    recomendado: (
      <>
        Continuar
        <br />
        no DAS
      </>
    ),
  };

  // o toque é demonstração: troca o que a tela mostra e desce até o registro
  function responder(r: Resposta) {
    setResposta(r);
    const secao = document.querySelector<HTMLElement>('.home-cenas');
    const preso = secao?.querySelector('.palco-preso');
    if (!secao || !preso) return;
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: window.scrollY + secao.getBoundingClientRect().top + telaDaResposta * preso.clientHeight,
      behavior: calmo ? 'auto' : 'smooth',
    });
  }

  const trocar = () => setResposta(proxima[resposta]);

  return (
    <Palco className="home-cenas" telas={cenas.total} preparar={preparar}>
      <div className="grao sangria" />

      <Palavra nome="artis" como="h1">
        Artis
      </Palavra>
      <Palavra nome="faltam">Faltam</Palavra>
      <Palavra nome="trinta-e-quatro">34</Palavra>
      <Palavra nome="trinta-e-tres">33</Palavra>
      {largo ? (
        <Palavra nome="cobre">Cobre só quem falta.</Palavra>
      ) : (
        <>
          <Palavra nome="cobre-so">Cobre só</Palavra>
          <Palavra nome="quem-falta">quem falta.</Palavra>
        </>
      )}

      <Peca nome="video">
        <div className="gz" />
        {comVideo ? (
          <video src="/mesa/previa.mp4" poster="/mesa/previa.webp" autoPlay muted loop playsInline aria-label="Mesa da Artis em uso, com dados de exemplo." />
        ) : (
          <picture>
            <source media="(min-width: 1100px)" srcSet="/mesa/computador.webp" />
            <img src="/mesa/celular.webp" alt="Mesa da Artis com dados de exemplo: faltam 34 clientes." />
          </picture>
        )}
      </Peca>

      <Peca nome="ini">
        <div className="obj ini">
          <b>Maurício recomenda</b>
          <p className="t">
            Regime
            <br />
            regular
          </p>
          <p className="ini-de">Clínica Sorriso</p>
        </div>
      </Peca>

      <Peca nome="rec">
        <div className="obj ini rec">
          <span className="marca" aria-hidden="true">
            A
          </span>
          <p className="t">Concordo</p>
          <p>
            <b>Lia Souza</b>
            <br />
            <span>
              {largo ? (
                <>
                  Clínica Sorriso
                  <br />
                  17/3/2027, 10:28
                </>
              ) : (
                'hoje, 10:28'
              )}
            </span>
          </p>
        </div>
      </Peca>

      <Peca nome="jan">
        <div className="mesa" aria-hidden="true">
          <div />
          <div />
          <div />
        </div>
      </Peca>

      <Peca nome="fone">
        <div className={largo ? 'fone' : 'fone-liso'}>
          <div className="camada">
            <TelaDoCliente cliente={cliente} moldura={largo} aoResponder={responder} />
          </div>
          <div className="camada">
            <TelaDoCliente cliente={cliente} moldura={largo} resposta={resposta} />
          </div>
        </div>
      </Peca>

      <Peca nome="cur">
        <svg width="34" height="36" viewBox="0 0 34 36" aria-hidden="true">
          <path d="M5 4l24 11-10.5 4L14 30z" fill="#fff" stroke="#0a0a0a" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </Peca>

      <Peca nome="monte">
        {largo ? (
          <ul className="monte lista">
            {faltando.map(([empresa, pessoa, recomendacao], i) => (
              <li key={empresa}>
                <p className="t">{empresa}</p>
                <span>{pessoa}</span>
                <span className="etiqueta">Não abriu</span>
                <span>{recomendacao}</span>
                <span className="lista-quando">Aviso criado há 7 dias</span>
                <span className={i ? 'bt claro' : 'bt'}>Abrir conversa</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="monte">
            <div className="obj" />
            <div className="obj" />
            <div className="obj" />
            <div className="obj frente">
              <span className="etiqueta">Não abriu</span>
              <p className="t">Oficina do Beto</p>
              <p className="monte-quando">Aviso criado há 7 dias</p>
              <div className="monte-pe">
                <span className="bt">Abrir conversa</span>
              </div>
            </div>
          </div>
        )}
      </Peca>

      <Peca nome="sai">
        {largo ? (
          <div className="lista">
            <div className="li">
              <p className="t">Floricultura Nina</p>
              <span>Nina Prado</span>
              <span className="etiqueta cheia">{respostas[resposta]}</span>
              <span>Continuar no DAS</span>
              <span className="lista-quando">Respondeu agora</span>
            </div>
          </div>
        ) : (
          <div className="obj sai">
            <span className="etiqueta cheia">{respostas[resposta]}</span>
            <p className="t">Floricultura Nina</p>
            <p>hoje, 10:32</p>
          </div>
        )}
      </Peca>

      <Peca nome="reg">
        <div className="reg">
          <p className="g reg-palavra">{respostas[resposta]}</p>
          <dl>
            {[
              ['Nina Prado', 'nome informado, não conferido'],
              ['Floricultura Nina', 'empresa de exemplo'],
              ['17/3/2027, 10:32', 'horário de Brasília'],
            ].map(([valor, rotulo]) => (
              <div key={rotulo}>
                <dt className="t">{valor}</dt>
                <dd>{rotulo}</dd>
              </div>
            ))}
          </dl>
          <p className="t reg-frase">Maurício Alves recomendou continuar no DAS.</p>
        </div>
      </Peca>

      <p className="frase t" data-n="1">
        O contador recomenda.
        <br />
        O cliente aprova.
      </p>
      <p className="frase t" data-n="4">
        {largo ? (
          <>
            Responda no
            <br />
            lugar da Nina.
          </>
        ) : (
          'Responda no lugar da Nina.'
        )}
      </p>
      <div className="frase t" data-n="5">
        <p>
          {largo ? (
            <>
              Menos um
              <br />
              para cobrar.
            </>
          ) : (
            'Menos um para cobrar.'
          )}
        </p>
        {!largo && (
          <button type="button" className="bt claro" onClick={trocar} aria-label="Trocar a resposta">
            Trocar
          </button>
        )}
      </div>
      <p className="frase t" data-n="6">
        Quem já respondeu e não
        <br />
        precisa de nada sai da mesa.
      </p>
      {largo && (
        <p className="frase t" data-n="7">
          Cada resposta
          <br />
          vira um registro.
        </p>
      )}
      <p className="frase nota canto" data-n="4">
        Exemplo. Nada é enviado.
      </p>
      {largo && (
        <>
          <p className="frase nota canto" data-n="1">
            Telas de exemplo
          </p>
          <div className="frase canto canto-botao" data-n="5">
            <button type="button" className="bt claro" onClick={trocar}>
              Trocar a resposta
            </button>
          </div>
          <p className="frase nota canto" data-n="6">
            Dados de exemplo
          </p>
        </>
      )}

      <div className="noite sangria" />
    </Palco>
  );
}
