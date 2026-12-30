// Prévia: o computador (build:local) e os branches do Cloudflare Pages. Sem essa informação, vale como produção.
const ramo = process.env.CF_PAGES_BRANCH;

export const previa = process.env.SITE_LOCAL === '1' || (ramo !== undefined && ramo !== 'main');

// O que ainda não pode ir para a produção.
export const liberado = {
  // os artigos esperam o ok do Arthur
  blog: previa,
};
