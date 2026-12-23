export type Lugar = { coluna: number; linha: number };

export type Grade = {
  colunas: number;
  linhas: number;
  padaria: Lugar;
  balao: { colunas: [number, number]; linhas: [number, number] };
};

export const gradeLarga: Grade = {
  colunas: 12,
  linhas: 11,
  padaria: { coluna: 3, linha: 5 },
  balao: { colunas: [4, 9], linhas: [5, 6] },
};

export const gradeEstreita: Grade = {
  colunas: 10,
  linhas: 14,
  padaria: { coluna: 1, linha: 5 },
  balao: { colunas: [1, 10], linhas: [6, 7] },
};

const entre = (n: number, [de, ate]: [number, number]) => n >= de && n <= ate;

export function lugares({ colunas, linhas, padaria, balao }: Grade): Lugar[] {
  const livres: Lugar[] = [];
  for (let linha = 1; linha <= linhas; linha++) {
    for (let coluna = 1; coluna <= colunas; coluna++) {
      const daPadaria = coluna === padaria.coluna && linha === padaria.linha;
      const doBalao = entre(coluna, balao.colunas) && entre(linha, balao.linhas);
      if (!daPadaria && !doBalao) livres.push({ coluna, linha });
    }
  }
  return livres;
}

export function distancia(a: Lugar, b: Lugar): number {
  return Math.hypot(a.coluna - b.coluna, a.linha - b.linha);
}

export function opacidade(lugar: Lugar, { padaria }: Grade): number {
  return Math.min(1, 1.08 - 0.075 * distancia(lugar, padaria));
}
