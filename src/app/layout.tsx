import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Movimento } from '../components/Movimento.tsx';
import { fontesDoTopo } from '../config/fontes.ts';
import { site } from '../config/site.ts';
import { inicio } from '../lib/inicio.ts';
import './globals.css';

export const metadata: Metadata = {
  title: `${site.nome}, avisos para escritório de contabilidade`,
  description: 'Sistema de avisos para escritório de contabilidade. Em construção.',
  icons: { icon: site.iconeDaAba },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {fontesDoTopo.map((f) => (
          <link key={f} rel="preload" as="font" type="font/woff2" href={f} crossOrigin="anonymous" />
        ))}
        <script dangerouslySetInnerHTML={{ __html: inicio }} />
      </head>
      <body>
        <a className="pula" href="#conteudo">
          Pular para o conteúdo
        </a>
        {children}
        <Movimento />
      </body>
    </html>
  );
}
