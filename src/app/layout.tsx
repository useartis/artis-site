import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site } from '../config/site.ts';
import './globals.css';

const besley = localFont({ src: '../fonts/besley-latin.woff2', weight: '500 600', variable: '--besley', display: 'swap' });
const interTight = localFont({
  src: '../fonts/inter-tight-latin.woff2',
  weight: '400 600',
  variable: '--inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${site.nome}, avisos para escritório de contabilidade`,
  description: 'Sistema de avisos para escritório de contabilidade. Em construção.',
  icons: { icon: site.iconeDaAba },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${besley.variable} ${interTight.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{'.navbar-menu{display:none}'}</style>
        </noscript>
        <a className="pular-conteudo" href="#conteudo" data-atras-do-menu>
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
