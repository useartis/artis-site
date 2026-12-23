export type Dado =
  | { estado: 'pendente'; rotulo: string }
  | { estado: 'preenchido'; valor: string };

export const opcoesDeFotos = ['todas', 'sem-padeiro', 'nenhuma'] as const;
export type Fotos = (typeof opcoesDeFotos)[number];

function lerFotos(valor: string | undefined, padrao: Fotos): Fotos {
  if (valor === undefined) return padrao;
  const opcao = opcoesDeFotos.find((o) => o === valor);
  if (!opcao) throw new Error(`SITE_FOTOS deve ser ${opcoesDeFotos.join(', ')}. Veio "${valor}".`);
  return opcao;
}

export type Site = {
  nome: string;
  iconeDaAba: string;
  telefone: string;
  responsavel: Dado;
  documento: string | null;
  cidade: string | null;
  email: Dado;
  publicadoEm: Dado;
  fotos: Fotos;
};

export const site: Site = {
  nome: 'Artis',
  iconeDaAba: '/icone-aba.svg',
  telefone: '5511939433170',
  responsavel: { estado: 'preenchido', valor: 'Arthur Lucas' },
  documento: null,
  cidade: null,
  email: { estado: 'preenchido', valor: 'novelolab.contato@gmail.com' },
  publicadoEm: { estado: 'preenchido', valor: '23/12/2026' },
  fotos: lerFotos(process.env.SITE_FOTOS, 'sem-padeiro'),
};
