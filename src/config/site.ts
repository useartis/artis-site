export type Dado =
  | { estado: 'pendente'; rotulo: string }
  | { estado: 'preenchido'; valor: string };

export type Site = {
  nome: string;
  iconeDaAba: string;
  telefone: string;
  responsavel: Dado;
  documento: string | null;
  cidade: string | null;
  email: Dado;
  publicadoEm: Dado;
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
};
