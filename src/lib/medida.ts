// Mede a tinta das palavras gigantes (Besley 600, espaçamento -0.055em) para encostá-las nas margens.
const ESPACO = -0.055;

export const familiaDoTitulo = () => getComputedStyle(document.documentElement).getPropertyValue('--besley');

export function contexto(): CanvasRenderingContext2D {
  const c = document.createElement('canvas').getContext('2d');
  if (!c) throw new Error('Sem canvas 2D.');
  return c;
}

// l = borda esquerda da tinta, r = direita, b = linha de base; tudo para corpo 100
export function tinta(texto: string) {
  const c = contexto();
  c.font = `600 100px ${familiaDoTitulo()}`;
  // o Safari não tem letterSpacing no canvas: o desconto é feito na conta
  const nativo = 'letterSpacing' in c;
  if (nativo) c.letterSpacing = `${ESPACO * 100}px`;
  const m = c.measureText(texto);
  const desconto = nativo ? 0 : ESPACO * 100 * Math.max(texto.length - 1, 0);
  return {
    l: -m.actualBoundingBoxLeft,
    r: m.actualBoundingBoxRight + desconto,
    b: (100 - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent,
  };
}

// corpo em px para a tinta do texto ocupar exatamente a largura
export function cabe(texto: string, largura: number): number {
  const m = tinta(texto);
  return (largura / (m.r - m.l)) * 100;
}

export const fontesProntas = () => {
  // só a primeira família: a reserva do next/font é uma fonte do sistema, que pode não existir e derruba o load
  const titulo = familiaDoTitulo().split(',')[0];
  return Promise.allSettled(['500', '600'].map((peso) => document.fonts.load(`${peso} 100px ${titulo}`)));
};
