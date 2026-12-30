import { liberado } from './publicacao.ts';

const todas = [
  { id: 'como', rotulo: 'Como funciona', href: '/como-funciona' },
  { id: 'planos', rotulo: 'Planos', href: '/planos' },
  { id: 'docs', rotulo: 'Documentação', href: '/documentacao' },
  { id: 'blog', rotulo: 'Blog', href: '/blog' },
] as const;

export const paginas = todas.filter((p) => p.id !== 'blog' || liberado.blog);

export type Pagina = (typeof todas)[number]['id'];

export const contato = { rotulo: 'Falar do meu escritório', href: '/contato' } as const;
export const instagram = 'https://www.instagram.com/useartis/';
