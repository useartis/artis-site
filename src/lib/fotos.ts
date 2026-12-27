import { carteiraLarga } from '../config/fotos.ts';
import type { Fotos } from '../config/site.ts';

const larguras = [1440, 768, 390] as const;
const formatos = ['avif', 'webp', 'jpg'] as const;

const porLargura = (base: string) =>
  larguras.flatMap((l) => formatos.map((f) => `${base}-${l}.${f}`));

// sem rosto: a padaria dos exemplos tem nome e fala inventados
const retratoDaPadaria = (fotos: Fotos) => (fotos === 'todas' ? 'marcos' : 'padaria');

export function fotoDaPadaria(fotos: Fotos): string | null {
  if (fotos === 'nenhuma') return null;
  return `/fotos/pessoas/${retratoDaPadaria(fotos)}.webp`;
}

export function fotoDoHistorico(fotos: Fotos): 'padeiro' | 'padaria-maos' {
  return fotos === 'todas' ? 'padeiro' : 'padaria-maos';
}

export function arquivosDeFoto(fotos: Fotos): string[] {
  const historico = porLargura(fotoDoHistorico(fotos));
  if (fotos === 'nenhuma') return historico;
  const pessoas = carteiraLarga.map((nome) => `pessoas/${nome}.webp`);
  pessoas.push(`pessoas/${retratoDaPadaria(fotos)}.webp`);
  return [...historico, ...pessoas];
}
