import { site } from '../../config/site.ts';
import { fotoDoHistorico } from '../../lib/fotos.ts';
import { Botao } from '../Botao.tsx';
import { Baixar } from '../icones.tsx';

const registros = [
  { dia: 'Segunda', curto: 'Seg', hora: '09:12', texto: 'Conversa aberta', onde: ' no WhatsApp' },
  { dia: 'Quarta', curto: 'Qua', hora: '10:40', texto: 'Conversa aberta de novo', onde: ' no WhatsApp' },
  { dia: 'Quarta', curto: 'Qua', hora: '10:52', texto: 'Link aberto', onde: '' },
];

const recortes = [
  { largura: 1440, media: '(min-width: 1280px)', w: 1440, h: 1640 },
  { largura: 768, media: '(min-width: 768px)', w: 1536, h: 880 },
  { largura: 390, media: null, w: 1170, h: 870 },
] as const;

const alternativo = {
  padeiro: 'Homem de boné, óculos e avental em uma padaria.',
  'padaria-maos': 'Mãos trabalhando a massa em uma padaria.',
};

function Foto() {
  const nome = fotoDoHistorico(site.fotos);
  const celular = recortes[2];
  return (
    <picture>
      {recortes.flatMap((r) =>
        (['avif', 'webp'] as const).map((formato) => (
          <source
            key={`${r.largura}-${formato}`}
            media={r.media ?? undefined}
            type={`image/${formato}`}
            srcSet={`/fotos/${nome}-${r.largura}.${formato}`}
            width={r.w}
            height={r.h}
          />
        )),
      )}
      {recortes.map(
        (r) =>
          r.media && (
            <source key={r.largura} media={r.media} srcSet={`/fotos/${nome}-${r.largura}.jpg`} width={r.w} height={r.h} />
          ),
      )}
      <img
        src={`/fotos/${nome}-${celular.largura}.jpg`}
        width={celular.w}
        height={celular.h}
        alt={alternativo[nome]}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

export function Historico() {
  return (
    <section className="cena historico" data-cena="historico" data-tema="preto">
      <div className="historico-foto">
        <Foto />
        <p className="balao-foto">
          <small>Padaria Estrela</small>
          Que aviso? Não recebi nada.
        </p>
      </div>
      <div className="historico-texto">
        <h2 className="titulo">Está registrado.</h2>
        <ol>
          {registros.map((r) => (
            <li key={r.hora}>
              <span className="registro-quando">
                <span className="so-largo">{r.dia}</span>
                <span className="so-celular">{r.curto}</span>, {r.hora}
              </span>
              <span>
                {r.texto}
                <span className="so-largo">{r.onde}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="comprovante">
          <p className="comprovante-topo">
            <span>
              <span className="so-largo">Quarta</span>
              <span className="so-celular">Qua</span>, 10:54
            </span>
            <span>Exemplo</span>
          </p>
          <p className="comprovante-resposta">Concordo</p>
          <p className="comprovante-nome">Nome informado: Marcos Lima</p>
          <p className="apagado">Texto mostrado no link</p>
          <p>Olhamos o ano da sua empresa e recomendamos continuar como está. Você concorda?</p>
        </div>
        <Botao tipo="desenho" tom="claro" icone={<Baixar />}>
          Baixar em PDF
        </Botao>
      </div>
    </section>
  );
}
