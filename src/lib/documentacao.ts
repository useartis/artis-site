export type Assunto = { titulo: string; resumo: string; pagina: 'ia' | null };

const emBreve = (titulo: string, resumo: string): Assunto => ({ titulo, resumo, pagina: null });

export const grupos: { nome: string; assuntos: Assunto[] }[] = [
  {
    nome: 'Primeiros passos',
    assuntos: [
      emBreve('Começar', 'Do cadastro ao primeiro aviso.'),
      emBreve('Importar a carteira', 'Trazer seus clientes de uma planilha.'),
      emBreve('Criar um aviso', 'Quem recebe e o que recomendar.'),
    ],
  },
  {
    nome: 'No dia a dia',
    assuntos: [
      emBreve('A página do cliente', 'O que ele vê e as três respostas.'),
      emBreve('Tarefas e equipe', 'Quem cuida de cada cliente.'),
      emBreve('Andamento', 'Quem respondeu, quem falta e o prazo.'),
    ],
  },
  {
    nome: 'Ligações e segurança',
    assuntos: [
      emBreve('Integrações', 'O que dá para ligar na Artis.'),
      { titulo: 'Use a Artis na sua IA', resumo: 'Pergunte sem abrir o painel.', pagina: 'ia' },
      emBreve('Segurança e dados', 'O que fica guardado e quem vê.'),
    ],
  },
];

export const hrefDaIa = '/documentacao/use-na-sua-ia';

const simples = (texto: string) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filtrar(busca: string) {
  const termo = simples(busca.trim());
  return grupos
    .map((g) => ({ ...g, assuntos: g.assuntos.filter((a) => simples(`${a.titulo} ${a.resumo}`).includes(termo)) }))
    .filter((g) => g.assuntos.length > 0);
}
