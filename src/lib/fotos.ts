import { carteiraLarga } from '../config/fotos.ts';
import type { Fotos } from '../config/site.ts';

const larguras = [1440, 768, 390] as const;
const formatos = ['avif', 'webp', 'jpg'] as const;

const porLargura = (base: string) =>
  larguras.flatMap((l) => formatos.map((f) => `${base}-${l}.${f}`));

export function fotoDaPadaria(fotos: Fotos): string | null {
  return fotos === 'todas' ? '/fotos/pessoas/marcos.webp' : null;
}

export function fotoDoHistorico(fotos: Fotos): 'padeiro' | 'padaria-maos' {
  return fotos === 'todas' ? 'padeiro' : 'padaria-maos';
}

export function arquivosDeFoto(fotos: Fotos): string[] {
  const historico = porLargura(fotoDoHistorico(fotos));
  if (fotos === 'nenhuma') return historico;
  const pessoas = carteiraLarga.map((nome) => `pessoas/${nome}.webp`);
  if (fotos === 'todas') pessoas.push('pessoas/marcos.webp');
  return [...historico, ...pessoas];
}
