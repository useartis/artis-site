// astro: a página é gerada em conteudo/, então o link recarrega em vez de navegar pelo Next
export const paginas = [
  { id: 'como', rotulo: 'Como funciona', href: '/como-funciona' },
  { id: 'planos', rotulo: 'Planos', href: '/planos' },
  { id: 'docs', rotulo: 'Documentação', href: '/documentacao', astro: true },
  { id: 'blog', rotulo: 'Blog', href: '/blog', astro: true },
] as const;

export type Pagina = (typeof paginas)[number]['id'];

export const contato = { rotulo: 'Falar do meu escritório', href: '/contato' } as const;
export const instagram = 'https://www.instagram.com/useartis/';
