// Imagens que ainda vão mudar. Trocar aqui (ou o arquivo em public/) muda o site inteiro.

// Capas do blog, em preto, branco e cinza (design/home-2027-v10/capas).
export const capas = {
  'explicar-em-marco': '/capas/capa-1.svg',
  'link-nao-aberto': '/capas/capa-2.svg',
  'resposta-por-escrito': '/capas/capa-3.svg',
  'lista-de-quem-recebe': '/capas/capa-4.svg',
  'prazo-do-escritorio': '/capas/capa-5.svg',
} as const;

export const destaqueDoMenu = {
  href: '/blog',
  titulo: 'Seu cliente não abriu o link. E agora?',
  capa: capas['link-nao-aberto'],
};

// Vídeo do painel na abertura, com clientes inventados. Trocou o vídeo: refaça os tempos dos capítulos e as duas
// capas, que são o primeiro quadro de cada arquivo. A versão -c é a do celular (390x600), com os mesmos tempos.
export const filme = {
  rotulo: 'O painel da Artis: Mesa, Avisos, Tarefas, Carteira e Andamento',
  // começo de cada capítulo, em segundos
  capitulos: [
    { nome: 'Mesa', em: 0 },
    { nome: 'Avisos', em: 9.62 },
    { nome: 'Tarefas', em: 16.02 },
    { nome: 'Carteira', em: 17.63 },
    { nome: 'Andamento', em: 20.42 },
  ],
  celularAte: 699,
  computador: '/telas/filme',
  celular: '/telas/filme-c',
} as const;
