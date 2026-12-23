import { site } from '../config/site.ts';
import { fotoDaPadaria } from '../lib/fotos.ts';

export function Padaria({ className, preguicosa = true }: { className: string; preguicosa?: boolean }) {
  const foto = fotoDaPadaria(site.fotos);
  if (!foto) return <span className={`${className} inicial`}>PE</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={foto} alt="" width={144} height={144} decoding="async" loading={preguicosa ? 'lazy' : 'eager'} />
  );
}
