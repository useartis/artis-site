import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { precos } from './src/config/planos.ts';
import { site } from './src/config/site.ts';
import { exigirDados } from './src/lib/pendencias.ts';

export default function configurar(fase: string): NextConfig {
  if (fase === PHASE_PRODUCTION_BUILD) exigirDados(site, precos.confirmados, process.env.SITE_LOCAL === '1');
  return {
    output: 'export',
    images: { unoptimized: true },
  };
}
