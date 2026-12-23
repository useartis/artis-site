import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { site } from './src/config/site.ts';
import { exigirDados } from './src/lib/pendencias.ts';

export default function configurar(fase: string): NextConfig {
  if (fase === PHASE_PRODUCTION_BUILD) exigirDados(site, process.env.SITE_LOCAL === '1');
  return {
    output: 'export',
    images: { unoptimized: true },
  };
}
