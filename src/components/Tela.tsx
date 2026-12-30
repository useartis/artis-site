// Foto de /telas: AVIF, que pesa metade, e WebP para o navegador antigo.
// "depois" é para o que está escondido: a foto só baixa quando a pessoa vai abrir (lib/pagina.ts).
type Props = { nome: string; alt?: string; className?: string; loading?: 'lazy'; depois?: boolean };

export function Tela({ nome, alt = '', className, loading, depois }: Props) {
  const avif = `/telas/${nome}.avif`;
  const webp = `/telas/${nome}.webp`;
  return (
    <picture>
      {depois ? <source type="image/avif" data-srcset={avif} /> : <source type="image/avif" srcSet={avif} />}
      {depois ? <img data-src={webp} alt={alt} className={className} /> : <img src={webp} alt={alt} className={className} loading={loading} decoding="async" fetchPriority={loading ? undefined : 'low'} />}
    </picture>
  );
}
