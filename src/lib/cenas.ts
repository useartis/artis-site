export type Tema = 'branco' | 'preto' | 'bege' | 'bege-escuro';

// pe: a cor no fim da cena, que a barra de baixo do Safari repete
export const cenas = [
  { id: 'abertura', tema: 'branco', pe: 'bege', secao: null },
  { id: 'carteira', tema: 'preto', pe: 'preto', secao: 'Problema' },
  { id: 'numeros', tema: 'bege', pe: 'bege', secao: 'Problema' },
  { id: 'painel', tema: 'branco', pe: 'branco', secao: 'Painel' },
  { id: 'cobranca', tema: 'branco', pe: 'bege', secao: 'Cobrança' },
  { id: 'resposta', tema: 'bege', pe: 'bege', secao: 'Resposta' },
  { id: 'historico', tema: 'preto', pe: 'preto', secao: 'Histórico' },
  { id: 'ia', tema: 'bege-escuro', pe: 'bege-escuro', secao: 'IA' },
  { id: 'conversa', tema: 'preto', pe: 'preto', secao: null },
] as const satisfies readonly { id: string; tema: Tema; pe: Tema; secao: string | null }[];
