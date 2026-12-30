// A geometria das 8 cenas da Home e o desenho de cada posição da rolagem.
import type { Quadro } from '../Palco.tsx';
import { cabe, contexto, familiaDoTitulo, tinta } from '../../lib/medida.ts';
import { curva, lim, mix, roteiro } from '../../lib/rolagem.ts';

// pausa de cada cena e passagens entre elas, em alturas de tela
export const cenas = roteiro([0.15, 0.35, 0.45, 0.55, 0.55, 0.55, 0.55, 0], [1.1, 1.1, 1.1, 0.8, 1.1, 1.1, 1.3]);
// a rolagem em que a cena 5 (a resposta registrada) fica parada
export const telaDaResposta = 5.85;

type Ponto = [number, number];
type Cantos = [Ponto, Ponto, Ponto, Ponto];
// x,y = centro; q = cantos da tela inclinada
type Estado = { x: number; y: number; o: number; z: number; s?: number; r?: number; w?: number; h?: number; q?: Cantos };
type Palavra = { l: number; b: number; f: number; o: number; z: number };
type PorCena<T> = Partial<Record<number, T>>;

export type Objeto = 'video' | 'ini' | 'rec' | 'jan' | 'fone' | 'cur' | 'monte' | 'sai' | 'reg';
export type NomeDaPalavra = 'artis' | 'faltam' | 'trinta-e-quatro' | 'trinta-e-tres' | 'cobre' | 'cobre-so' | 'quem-falta';

const geometriaLarga: Partial<Record<Objeto, PorCena<Estado>>> = {
  video: {
    1: { x: 744, y: 632, w: 672, h: 378, q: [[125, 50], [612, 33], [619, 366], [63, 337]], o: 1, z: 5 },
    2: { x: 720, y: 484, w: 1376, h: 774, o: 1, z: 5 },
    3: { x: 720, y: 640, w: 1100, h: 619, o: 1, z: 5 },
  },
  ini: { 1: { x: 300, y: 668, r: -6, o: 1, z: 6 }, 2: { x: -240, y: 680, r: -14, o: 0, z: 6 } },
  rec: { 1: { x: 1216, y: 688, r: 6, o: 1, z: 7 }, 2: { x: 1680, y: 710, r: 14, o: 0, z: 7 } },
  jan: { 2: { x: 720, y: 484, s: 1376 / 1240, o: 1, z: 6 }, 3: { x: 720, y: 652, o: 1, z: 6 }, 4: { x: 720, y: 1360, o: 1, z: 4 } },
  // no computador é a linha de quem respondeu: entra com a lista e sai pela direita
  sai: { 5: { x: 720, y: 405, o: 1, z: 10 }, 6: { x: 2200, y: 405, o: 1, z: 10 } },
  fone: { 3: { x: 0, y: 1400, o: 1, z: 8 }, 4: { x: 0, y: 484, o: 1, z: 8 }, 5: { x: 0, y: 484, o: 1, z: 8 }, 6: { x: 0, y: -460, o: 1, z: 8 } },
  cur: { 3: { x: 980, y: 960, o: 0, z: 20 }, 4: { x: 0, y: 640, o: 1, z: 20 }, 5: { x: 0, y: 640, o: 0, z: 20 } },
  monte: { 5: { x: 720, y: 1240, o: 1, z: 9 }, 6: { x: 720, y: 560, o: 1, z: 9 }, 7: { x: -760, y: 560, o: 0, z: 9 } },
  reg: { 6: { x: 720, y: 1500, o: 1, z: 12 }, 7: { x: 720, y: 410, o: 1, z: 12 }, 8: { x: 720, y: 410, o: 1, z: 12 } },
};

const geometriaEstreita: Partial<Record<Objeto, PorCena<Estado>>> = {
  video: {
    1: { x: 195, y: 470, w: 342, h: 300, q: [[54, 24], [318, 14], [306, 640], [8, 620]], o: 1, z: 5 },
    2: { x: 195, y: 452, w: 342, h: 708, o: 1, z: 5 },
    3: { x: 195, y: 540, w: 326, h: 660, o: 1, z: 5 },
  },
  ini: { 1: { x: 112, y: 634, r: -5, o: 1, z: 6 }, 2: { x: -140, y: 560, r: -12, o: 0, z: 6 } },
  rec: { 1: { x: 288, y: 660, r: 4, o: 1, z: 7 }, 2: { x: 540, y: 600, r: 12, o: 0, z: 7 } },
  jan: { 2: { x: 195, y: 452, o: 1, z: 6 }, 3: { x: 195, y: 534, o: 1, z: 6 }, 4: { x: 195, y: 1300, o: 1, z: 4 } },
  sai: { 5: { x: 195, y: 700, r: 0, s: 0.6, o: 0, z: 7 }, 6: { x: 334, y: 668, r: 7, o: 1, z: 7 }, 7: { x: 620, y: 640, r: 14, o: 0, z: 7 } },
  fone: { 3: { x: 195, y: 1300, o: 1, z: 8 }, 4: { x: 195, y: 469, o: 1, z: 8 }, 5: { x: 195, y: 469, o: 1, z: 8 }, 6: { x: 195, y: -400, o: 1, z: 8 } },
  monte: { 5: { x: 195, y: 1200, r: 6, o: 1, z: 9 }, 6: { x: 195, y: 446, r: 0, o: 1, z: 9 }, 7: { x: -260, y: 500, r: -10, o: 0, z: 9 } },
  reg: { 6: { x: 195, y: 1300, o: 1, z: 12 }, 7: { x: 195, y: 400, o: 1, z: 12 }, 8: { x: 195, y: 400, o: 1, z: 12 } },
};

// as palavras gigantes: l = borda esquerda da tinta, b = linha de base, f = corpo
function palavras({ largo, escala, sobra }: Quadro) {
  const largura = (t: string, f: number) => ((tinta(t).r - tinta(t).l) * f) / 100;
  const fora = (e: Palavra, dx: number, dy: number): Palavra => ({ ...e, l: e.l + dx, b: e.b + dy, o: 0 });
  // a palavra Artis pousa na marca da navbar, que não é escalada com o palco
  const marca = largo ? { l: 52, b: 51.5, f: 27 } : { l: 41, b: 45, f: 25 };
  const pouso: Palavra = { l: (marca.l - sobra) / escala, b: marca.b / escala, f: marca.f / escala, o: 1, z: 61 };
  const naMarca = Object.fromEntries([2, 3, 4, 5, 6, 7, 8].map((n) => [n, pouso]));
  const p: Partial<Record<NomeDaPalavra, PorCena<Palavra>>> = {};
  let meio = 0;

  if (largo) {
    p.artis = { 1: { l: 32, b: 534, f: cabe('Artis', 1376), o: 1, z: 1 }, ...naMarca };
    const f3 = cabe('Faltam 34', 1240);
    const a: Palavra = { l: 100, b: 300, f: f3, o: 1, z: 1 };
    const n: Palavra = { l: 1340 - largura('34', f3), b: 300, f: f3, o: 1, z: 1 };
    // na cena 4 o celular fica entre "Faltam" e "34"
    const f4 = 208;
    const vao = 50;
    const celular = 372;
    const wf = largura('Faltam', f4);
    const total = wf + largura('34', f4) + celular + vao * 2;
    const x0 = (1440 - total) / 2;
    meio = x0 + wf + vao + celular / 2;
    const A: Palavra = { l: x0, b: 552, f: f4, o: 1, z: 1 };
    const N: Palavra = { l: x0 + wf + celular + vao * 2, b: 552, f: f4, o: 1, z: 1 };
    p.faltam = { 2: { ...a, b: 620 }, 3: a, 4: A, 5: A, 6: fora(A, -160, 0) };
    p['trinta-e-quatro'] = { 2: { ...n, b: 620 }, 3: n, 4: N, 5: { ...N, b: 492, o: 0 } };
    p['trinta-e-tres'] = { 4: { ...N, b: 612, o: 0 }, 5: N, 6: fora(N, 160, 0) };
    const f6 = cabe('Cobre só quem falta.', 1376);
    p.cobre = { 5: { l: 32, b: 300, f: f6, o: 0, z: 1 }, 6: { l: 32, b: 262, f: f6, o: 1, z: 1 }, 7: { l: 32, b: 180, f: f6, o: 0, z: 1 } };
  } else {
    p.artis = { 1: { l: 24, b: 252, f: cabe('Artis', 342), o: 1, z: 1 }, ...naMarca };
    const f = cabe('Faltam 34', 342);
    const A: Palavra = { l: 24, b: 154, f, o: 1, z: 1 };
    const N: Palavra = { l: 366 - largura('34', f), b: 154, f, o: 1, z: 1 };
    p.faltam = { 2: { ...A, b: 300 }, 3: A, 4: A, 5: A, 6: fora(A, -60, 0) };
    p['trinta-e-quatro'] = { 2: { ...N, b: 300 }, 3: N, 4: N, 5: { ...N, b: 134, o: 0 } };
    p['trinta-e-tres'] = { 4: { ...N, b: 176, o: 0 }, 5: N, 6: fora(N, 60, 0) };
    const f6 = cabe('quem falta.', 342);
    const linha = (b: number): PorCena<Palavra> => ({
      5: { l: 24, b: b + 40, f: f6, o: 0, z: 1 },
      6: { l: 24, b, f: f6, o: 1, z: 1 },
      7: { l: 24, b: b - 40, f: f6, o: 0, z: 1 },
    });
    p['cobre-so'] = linha(158);
    p['quem-falta'] = linha(158 + f6 * 0.98);
  }
  return { p, meio };
}

// leva o retângulo da imagem para quatro cantos
function cantos(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Cantos) {
  const a = x1 - x2;
  const b = x3 - x2;
  const c = x0 - x1 + x2 - x3;
  const d = y1 - y2;
  const e = y3 - y2;
  const f = y0 - y1 + y2 - y3;
  const D = a * e - b * d;
  const g = (c * e - b * f) / D;
  const k = (a * f - c * d) / D;
  return `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join()})`;
}

// o ponto preto dentro de uma letra da resposta, por onde a câmera entra na tela preta
function mira(el: HTMLElement, palavra: HTMLElement, concordo: boolean, W: number, H: number) {
  const texto = palavra.textContent;
  const corpo = parseFloat(getComputedStyle(palavra).fontSize);
  const c = contexto();
  c.canvas.width = 1600;
  c.canvas.height = 600;
  c.font = `600 ${corpo}px ${familiaDoTitulo()}`;
  for (let i = 0; i < texto.length; i++) {
    c.fillText(texto.charAt(i), 40 + c.measureText(texto.slice(0, i)).width - 0.055 * corpo * i, 450);
  }
  const y = Math.round(450 - corpo * (concordo ? 0.6 : 0.3));
  const linha = c.getImageData(0, y, 1600, 1).data;
  const tracos: [number, number][] = [];
  let inicio = -1;
  for (let i = 0; i < 1600; i++) {
    const cheio = (linha[i * 4 + 3] ?? 0) > 200;
    if (cheio && inicio < 0) inicio = i;
    if (!cheio && inicio >= 0) {
      tracos.push([inicio, i]);
      inicio = -1;
    }
  }
  // em "Concordo" é a haste do "d", o último traço na altura das ascendentes
  const [u, v] = tracos.at(concordo ? -1 : 0) ?? [700, 720];
  const m = c.measureText('A');
  const base = (corpo - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  return {
    x: el.offsetLeft + palavra.offsetLeft - 40 + (u + v) / 2,
    y: el.offsetTop + palavra.offsetTop + base - (450 - y),
    k: (Math.hypot(W, H) / (v - u)) * 1.05,
  };
}

function um<T extends Element = HTMLElement>(raiz: Element, seletor: string): T {
  const el = raiz.querySelector<T>(seletor);
  if (!el) throw new Error(`Falta ${seletor} no palco.`);
  return el;
}

export function prepararHome(palco: HTMLElement, quadro: Quadro, concordo: boolean, midia: 'img' | 'video'): (t: number) => void {
  const { largo, W, H, calmo } = quadro;
  const geometria = largo ? geometriaLarga : geometriaEstreita;
  const { p, meio } = palavras(quadro);
  const IW = largo ? 1440 : 390;
  const IH = largo ? 900 : 960;
  const raiz = document.documentElement;

  const objetos = [...palco.querySelectorAll<HTMLElement>('[data-o]')].map((el) => ({ el, nome: el.dataset.o as Objeto }));
  const textos = [...palco.querySelectorAll<HTMLElement>('[data-palavra]')].map((el) => {
    const nome = el.dataset.palavra as NomeDaPalavra;
    return { el, nome, estados: p[nome], tinta: tinta(el.textContent) };
  });
  const frases = [...palco.querySelectorAll<HTMLElement>('[data-n]')];
  const noite = um(palco, '.noite');
  const telas = [...palco.querySelectorAll<HTMLElement>('[data-o="fone"] .camada')];

  const reg = um(palco, '[data-o="reg"]');
  const palavra = um(reg, '.reg-palavra');
  const corpo = cabe(palavra.textContent, largo ? 1376 : 342);
  palavra.style.fontSize = `${corpo}px`;
  palavra.style.marginLeft = `${(-tinta(palavra.textContent).l * corpo) / 100}px`;
  reg.style.display = 'block';
  reg.style.transform = 'none';
  const alvo = mira(um(reg, '.reg'), palavra, concordo, W, H);

  function objeto({ el, nome }: { el: HTMLElement; nome: Objeto }, s: number, a: number, b: number, u: number) {
    const E = geometria[nome];
    const A = E?.[a];
    if (!A || (!E?.[b] && u > 0)) {
      el.style.display = 'none';
      return;
    }
    const C = E?.[b] ?? A;
    const atraso = nome === 'fone' || nome === 'monte' || nome === 'reg' ? 0.12 : 0;
    const linha = largo && nome === 'sai';
    const t = curva(linha ? (u - 0.6) / 0.4 : atraso && a !== 4 ? (u - atraso) / (1 - atraso) : u);
    el.style.display = 'block';
    const g = (n: 'x' | 'y' | 'o' | 'w' | 'h' | 's' | 'r') => {
      const padrao = n === 's' ? 1 : 0;
      return mix(A[n] ?? padrao, C[n] ?? padrao, t);
    };

    if (A.w !== undefined) {
      // a tela da Mesa: começa inclinada e endireita
      el.style.width = `${g('w')}px`;
      el.style.height = `${g('h')}px`;
      const img = um(el, midia);
      const canto = (E: Estado): Cantos => {
        if (E.q) return E.q;
        const escala = (E.w ?? 0) / IW;
        return [[0, 0], [E.w ?? 0, 0], [E.w ?? 0, IH * escala], [0, IH * escala]];
      };
      const de = canto(A);
      const para = canto(C);
      img.style.width = `${IW}px`;
      const meio = (i: 0 | 1 | 2 | 3): Ponto => [mix(de[i][0], para[i][0], t), mix(de[i][1], para[i][1], t)];
      img.style.transform = cantos(IW, IH, [meio(0), meio(1), meio(2), meio(3)]);
      const reta = curva(lim(s - 1));
      img.style.boxShadow = `0 ${40 * (1 - reta)}px ${70 * (1 - reta)}px -20px rgb(0 0 0 / ${0.45 * (1 - reta)})`;
      um(el, '.gz').style.opacity = `${1 - lim((reta - 0.55) * 2.4)}`;
      el.style.boxShadow = `0 0 0 1px rgb(228 228 228 / ${reta}), 0 30px 60px -30px rgb(0 0 0 / ${0.35 * reta})`;
    }

    if (nome === 'jan') {
      // o título da Mesa sai de dentro dela para virar o "Faltam 34" gigante
      const mesa = um(el, '.mesa');
      const fecha = a === 2 ? curva(u * 1.25) : 1;
      const k = largo ? 1240 / 1440 : 342 / 390;
      const c1 = (largo ? 76 : 72) * k;
      const titulo = ((largo ? 216 : 232) * k - c1) * (1 - fecha);
      mesa.style.height = `${mix(largo ? (774 * 1240) / 1376 : 708, largo ? 760 : 700, a === 2 ? t : 1)}px`;
      (mesa.lastElementChild as HTMLElement).style.top = `${c1 + titulo}px`;
    }

    const dx = largo && nome === 'fone' ? meio : largo && nome === 'cur' ? meio + 82 : 0;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let o = g('o');
    if (nome === 'video' && s > 2) o = 0;
    if (nome === 'jan' && s === 2) o = 0;
    if (linha) o = a === 5 ? lim((u - 0.3) * 4) * (1 - lim((u - 0.85) * 7)) : 0;
    if (nome === 'cur') o = a === 4 ? 1 - lim(u * 4) : a === 3 ? lim((u - 0.8) * 5) : 0;
    el.style.zIndex = `${A.z}`;
    el.style.opacity = `${o}`;

    let escala = g('s');
    let ex = 0;
    let ey = 0;
    if (nome === 'reg' && a === 7 && u > 0) {
      escala = Math.pow(alvo.k, Math.pow(u / 0.9, 1.35));
      el.style.transformOrigin = `${alvo.x}px ${alvo.y}px`;
      const m = curva(u / 0.75);
      ex = (W / 2 - (A.x - w / 2 + alvo.x)) * m;
      ey = (H / 2 - (A.y - h / 2 + alvo.y)) * m;
    } else el.style.transformOrigin = '50% 50%';
    el.style.transform = `translate(${g('x') + dx - w / 2 + ex}px, ${g('y') - h / 2 + ey}px) rotate(${g('r')}deg) scale(${escala})`;
  }

  return (rolagem) => {
    const exata = cenas.cena(rolagem);
    const s = calmo ? Math.round(exata) : exata;
    const a = Math.min(8, Math.floor(s));
    const b = Math.min(8, a + 1);
    const u = s - a;

    for (const o of objetos) objeto(o, s, a, b, u);

    // a marca da navbar aparece quando a palavra gigante chega nela
    const pousou = a === 1 ? lim((curva(u) - 0.86) / 0.14) : 1;
    raiz.style.setProperty('--marca', `${pousou}`);
    raiz.style.setProperty('--nav', `${a === 7 ? (u > 0.94 ? lim((u - 0.94) * 17) : 1 - lim((u - 0.04) * 8)) : 1}`);
    const cinza = Math.round(10 + 245 * pousou);

    const d = a === 4 ? lim((u - 0.25) * 4) : a > 4 ? 1 : 0;
    // os botões do celular só recebem foco e toque na cena deles
    if (telas[0]) telas[0].inert = Math.abs(s - 4) > 0.5;
    telas.forEach((tela, i) => {
      tela.style.opacity = `${i ? d : d === 1 ? 0 : 1}`;
      tela.style.visibility = (i ? d > 0 : d < 1) ? 'visible' : 'hidden';
    });

    for (const palavra of textos) {
      const { el, nome, estados } = palavra;
      const A = estados?.[a];
      // depois da passagem, quem mostra o nome é a navbar
      if (!A || (!estados?.[b] && u > 0) || (nome === 'artis' && s > 1.985)) {
        el.style.opacity = '0';
        continue;
      }
      const C = estados?.[b] ?? A;
      const t = curva(u);
      const f = mix(A.f, C.f, t) / 100;
      const quanto = A.o === C.o ? 0 : a === 4 ? lim((u - (C.o ? 0.38 : 0.3)) * 8) : C.o ? lim((u - 0.5) * 4) : a === 7 ? lim((u - 0.04) * 8) : lim(u * 4);
      el.style.opacity = `${mix(A.o, C.o, quanto)}`;
      el.style.zIndex = `${(A.z > 9 || C.z > 9) && u > 0.6 ? 61 : A.z > 9 ? 61 : 1}`;
      el.style.color = nome === 'artis' ? `rgb(${cinza} ${cinza} ${cinza})` : '';
      el.style.transform = `translate(${mix(A.l, C.l, t) - palavra.tinta.l * f}px, ${mix(A.b, C.b, t) - palavra.tinta.b * f}px) scale(${f})`;
    }

    for (const frase of frases) {
      const o = lim(1 - Math.abs(s - Number(frase.dataset.n)) * (s > 7 ? 12 : 4.5));
      frase.style.opacity = `${o}`;
      // botão que não se vê não recebe foco nem toque
      for (const botao of frase.querySelectorAll('button')) botao.style.visibility = o > 0.5 ? 'visible' : 'hidden';
    }

    const preto = a === 7 ? lim((u - 0.88) * 12) : a > 7 ? 1 : 0;
    noite.style.opacity = `${preto}`;
    noite.style.display = preto ? 'block' : 'none';
    if (s > 7.93) palco.dataset.tema = 'preto';
    else delete palco.dataset.tema;
    window.dispatchEvent(new Event('navbar:olhar'));
  };
}
