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

// Onde vai o vídeo do Arthur. Enquanto ele não chega, rodam estas fotos do painel de verdade, com clientes inventados.
// A versão -c é a do celular (390x600): o celular não baixa a do computador.
export const filme = {
  rotulo: 'O painel da Artis: Mesa, Avisos, Tarefas, Carteira e Andamento',
  capitulos: ['Mesa', 'Avisos', 'Tarefas', 'Carteira', 'Andamento'],
  celularAte: 699,
  quadro: (capitulo: string) => {
    const base = `/telas/${capitulo.toLowerCase()}`;
    return { computador: `${base}.webp`, celular: `${base}-c.webp` };
  },
} as const;
