export const totalDeClientes = 120;

// Posições (a partir de 0) de quem falta, sem a Padaria Estrela, que fecha a segunda linha de cada tela.
export const faltam = [
  1, 3, 9, 13, 16, 22, 26, 31, 32, 34, 42, 43, 45, 46, 48, 50, 52, 54, 55, 56, 57, 59, 63, 76, 79,
  85, 92, 93, 94, 101, 102, 108, 113,
];

export const colunas = { larga: 12, media: 20, estreita: 15 } as const;

export function lugar(indice: number, total: number) {
  return { coluna: (indice % total) + 1, linha: Math.floor(indice / total) + 1 };
}

export function indiceDaPadaria(total: number): number {
  return 2 * total - 1;
}

export type NaFila = {
  sigla: string;
  cliente: string;
  contato: string | null;
  detalhe: string;
  situacao: string;
  tom: 'abriu' | 'nao-abriu';
};

export const fila: NaFila[] = [
  { sigla: 'PE', cliente: 'Padaria Estrela', contato: 'Marcos', detalhe: 'Marcos Lima, não abriu', situacao: 'Não abriu', tom: 'nao-abriu' },
  { sigla: 'OD', cliente: 'Oficina Dois Irmãos', contato: null, detalhe: 'Abriu, não respondeu', situacao: 'Abriu, não respondeu', tom: 'abriu' },
  { sigla: 'BT', cliente: 'Bar do Tito', contato: null, detalhe: 'Não abriu', situacao: 'Não abriu', tom: 'nao-abriu' },
  { sigla: 'CS', cliente: 'Clínica Sorriso', contato: null, detalhe: 'Não abriu', situacao: 'Não abriu', tom: 'nao-abriu' },
];
