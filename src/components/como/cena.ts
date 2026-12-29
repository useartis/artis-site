import { lim } from '../../lib/rolagem.ts';
import { tinta } from '../../lib/medida.ts';

export const lin = (t: number, a: number, b: number) => lim((t - a) / (b - a));

// distância do topo da caixa até a linha de base
export const base = (texto: string, corpo: number) => (tinta(texto).b * corpo) / 100;

export function um(raiz: HTMLElement, seletor: string): HTMLElement {
  const el = raiz.querySelector<HTMLElement>(seletor);
  if (!el) throw new Error(`Cena sem ${seletor}`);
  return el;
}

export const todos = (raiz: HTMLElement, seletor: string) => [...raiz.querySelectorAll<HTMLElement>(seletor)];

export const poe = (el: HTMLElement, x: number, y: number, resto = '') => {
  el.style.transform = `translate(${x}px, ${y}px) ${resto}`;
};
