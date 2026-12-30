// Prévia: o computador (build:local) e os branches do Cloudflare Pages. Sem essa informação, vale como produção.
const ramo = process.env.CF_PAGES_BRANCH;

export const previa = process.env.SITE_LOCAL === '1' || (ramo !== undefined && ramo !== 'main');

// O que vai para a produção. Com false, a página some do site e do menu.
export const liberado = {
  blog: true as boolean,
};
