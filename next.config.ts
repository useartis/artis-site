import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { precos } from './src/config/planos.ts';
import { site } from './src/config/site.ts';
import { exigirDados } from './src/lib/pendencias.ts';

export default function configurar(fase: string): NextConfig {
  if (fase === PHASE_PRODUCTION_BUILD) exigirDados(site, precos.confirmados, process.env.SITE_LOCAL === '1');
  const previa = fase === PHASE_DEVELOPMENT_SERVER || process.env.SITE_LOCAL === '1';
  return {
    output: 'export',
    images: { unoptimized: true },
    // page.previa.tsx só vira rota fora da produção (src/config/publicacao.ts)
    pageExtensions: previa ? ['tsx', 'ts', 'previa.tsx'] : ['tsx', 'ts'],
    env: { SITE_PREVIA: previa ? '1' : '' },
  };
}
