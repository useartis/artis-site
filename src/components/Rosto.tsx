type Props = { nome: string; className?: string; style?: React.CSSProperties };

export function Rosto({ nome, className, style }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} style={style} src={`/fotos/pessoas/${nome}.webp`} alt="" width={112} height={112} loading="lazy" decoding="async" />
  );
}
