import { readFileSync } from 'node:fs';
import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { previa } from './src/config/publicacao.ts';
import { site } from './src/config/site.ts';
import { exigirDados, exigirTextos } from './src/lib/pendencias.ts';

const legais = ['conteudo/src/content/legal/privacidade.md', 'conteudo/src/content/legal/termos.md'];

export default function configurar(fase: string): NextConfig {
  if (fase === PHASE_PRODUCTION_BUILD) {
    exigirDados(site, process.env.SITE_LOCAL === '1');
    exigirTextos(Object.fromEntries(legais.map((arquivo) => [arquivo, readFileSync(arquivo, 'utf8')])), previa);
  }
  return {
    output: 'export',
    images: { unoptimized: true },
  };
}
