// Tudo o que é preço, limite ou condição fica aqui. Os valores são hipótese
// (PRECO-REFERENCIA.md do Finanças): a produção não é gerada enquanto confirmados for false.
export const precos = {
  confirmados: false as boolean,
  planos: [
    { nome: 'Essencial', valor: 97, ate: 100, para: 'Para o escritório menor.' },
    { nome: 'Escritório', valor: 197, ate: 300, para: 'Para o escritório maior.' },
  ],
  semTaxa: 'Sem taxa de entrada.',
  semFidelidade: 'Sem fidelidade.',
  equipe: 'De 2 a 15 pessoas, sem cobrar por pessoa.',
  porPessoa: 'Não. O preço é por escritório e muda com o tamanho da carteira.',
} as const;

export const planoPara = (empresas: number) => precos.planos.find((p) => empresas <= p.ate);
