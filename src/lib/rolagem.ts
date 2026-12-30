export const lim = (x: number) => Math.max(0, Math.min(1, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// a curva única do site, cubic-bezier(.65, 0, .15, 1), resolvida para o tempo
export function curva(x: number): number {
  const t = lim(x);
  if (t === 0 || t === 1) return t;
  let baixo = 0;
  let alto = 1;
  for (let i = 0; i < 20; i++) {
    const m = (baixo + alto) / 2;
    if (3 * (1 - m) * (1 - m) * m * 0.65 + 3 * (1 - m) * m * m * 0.15 + m * m * m < t) baixo = m;
    else alto = m;
  }
  const m = (baixo + alto) / 2;
  return 3 * (1 - m) * m * m + m * m * m;
}

export const vai = (t: number, a: number, b: number) => curva((t - a) / (b - a));

// Cenas presas: cada uma fica parada (pausa) e depois passa para a próxima (passagem), em alturas de tela.
// cena(t) devolve 1 na primeira cena parada, 1.5 no meio da primeira passagem, e assim por diante.
export function roteiro(pausas: readonly number[], passagens: readonly number[]) {
  const total = [...pausas, ...passagens].reduce((a, b) => a + b, 0);
  function cena(t: number): number {
    let resto = t;
    for (let i = 0; i < pausas.length; i++) {
      const pausa = pausas[i] ?? 0;
      if (resto <= pausa) return i + 1;
      resto -= pausa;
      const passagem = passagens[i];
      if (passagem === undefined) break;
      if (resto < passagem) return i + 1 + resto / passagem;
      resto -= passagem;
    }
    return pausas.length;
  }
  return { total, cena };
}
