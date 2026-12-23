export type Tema = 'branco' | 'preto' | 'bege' | 'bege-escuro';

export const cenas = [
  { id: 'abertura', tema: 'branco', secao: null },
  { id: 'carteira', tema: 'preto', secao: 'Problema' },
  { id: 'numeros', tema: 'bege', secao: 'Problema' },
  { id: 'painel', tema: 'branco', secao: 'Painel' },
  { id: 'cobranca', tema: 'branco', secao: 'Cobrança' },
  { id: 'resposta', tema: 'bege', secao: 'Resposta' },
  { id: 'historico', tema: 'preto', secao: 'Histórico' },
  { id: 'ia', tema: 'bege-escuro', secao: 'IA' },
  { id: 'conversa', tema: 'preto', secao: null },
] as const;
