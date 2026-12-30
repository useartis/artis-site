import { filme as midia } from '../config/midia.ts';
import { calma, todos, um } from './dom.ts';

// Rolagem da home. Quatro telas presas no total: abertura 1,2, celular 1,5 e registro 1,3 (home.css).

const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const tr = (p: number, a: number, b: number) => lim((p - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const su = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sai = (t: number) => 1 - Math.pow(1 - t, 3);

const celular = () => innerWidth < 900;
const margem = () => parseFloat(getComputedStyle(um('.nav>div')).paddingLeft);
const alturaNav = () => um('.nav').offsetHeight;
const alturaDaTela = () => (calma() ? innerHeight : um('#abre .palco').offsetHeight);

type Cena = { medir: () => void; fazer: (p: number) => void };

export function iniciarHome(): () => void {
  const fim = new AbortController();
  const { signal } = fim;
  filme(signal);
  cobre(signal);
  if (!calma()) rolagem(signal);
  return () => fim.abort();
}

function rolagem(signal: AbortSignal) {
  const cenas = [abertura(signal), faltam(signal), registro()] as const;
  const secoes = [um('#abre'), um('#faltam'), um('#registro')];
  // ponto em que cada cena está agora; segue o da rolagem com um pequeno atraso
  const em = [0, 0, 0];
  let quadro = 0;
  const alvo = (i: number) => {
    const s = secoes[i];
    return s ? lim((scrollY - s.offsetTop) / (s.offsetHeight - um('.palco', s).offsetHeight)) : 0;
  };
  const passo = () => {
    quadro = 0;
    let falta = false;
    cenas.forEach((cena, i) => {
      const v = alvo(i);
      const k = em[i] ?? 0;
      const n = Math.abs(v - k) < 0.0006 ? v : k + (v - k) * 0.24;
      if (n !== v) falta = true;
      if (n !== k) {
        em[i] = n;
        cena.fazer(n);
      }
    });
    dispatchEvent(new Event('navbar:olhar'));
    if (falta) pedir();
  };
  const pedir = () => {
    quadro ||= requestAnimationFrame(passo);
  };
  const medir = () => {
    if (signal.aborted) return;
    cenas.forEach((cena, i) => {
      cena.medir();
      em[i] = alvo(i);
      cena.fazer(em[i]);
    });
    for (const palco of todos('.cena .palco')) palco.dataset.pronto = '';
    dispatchEvent(new Event('navbar:olhar'));
  };

  addEventListener('scroll', pedir, { passive: true, signal });
  let largura = innerWidth;
  let altura = innerHeight;
  // no celular a barra do navegador muda a altura durante a rolagem: aí não se mede de novo
  addEventListener(
    'resize',
    () => {
      if (innerWidth === largura && Math.abs(innerHeight - altura) <= 120 && celular()) return;
      largura = innerWidth;
      altura = innerHeight;
      medir();
    },
    { signal },
  );
  signal.addEventListener('abort', () => cancelAnimationFrame(quadro));
  medir();
  void document.fonts.ready.then(medir);
}

// A. o nome, os dois cartões nos cantos e o vídeo que cresce
function abertura(signal: AbortSignal): Cena {
  const video = um('.vid');
  const controles = um('.ctl');
  const nome = um('#abre .pal');
  const letras = um('span', nome);
  const recomendacao = um('.car.r');
  const resposta = um('.car.c');
  const capitulos = um('.cap-v');
  let m = { w: 0, h: 0, x0: 0, y0: 0, x1: 0, y1: 0, s0: 1 };
  signal.addEventListener('abort', () => video.removeAttribute('style'));

  return {
    medir() {
      const p = margem();
      const W = innerWidth;
      const H = alturaDaTela();
      const n = alturaNav();
      const c = celular();
      const tela = document.createElement('canvas').getContext('2d');
      if (!tela) return;
      tela.font = '700 100px Sans';
      // o Safari não tem letterSpacing no canvas: o desconto é feito na conta
      const nativo = 'letterSpacing' in tela;
      if (nativo) tela.letterSpacing = '-5px';
      const t = tela.measureText(letras.textContent);
      const alto = t.actualBoundingBoxAscent / 100;
      const A = t.fontBoundingBoxAscent / 100;
      const D = t.fontBoundingBoxDescent / 100;
      const w100 = t.actualBoundingBoxLeft + t.actualBoundingBoxRight - (nativo ? 0 : 5 * (letras.textContent.length - 1));
      const f = Math.min((100 * (W - 2 * p)) / w100, (H * 0.72) / alto);
      const tinta = alto * f;
      letras.style.fontSize = `${f}px`;
      letras.style.lineHeight = '1';
      letras.style.marginLeft = `${(W - (w100 * f) / 100) / 2 + (t.actualBoundingBoxLeft * f) / 100}px`;
      nome.style.top = `${n + (c ? 16 : 20) - ((1 - A - D) / 2 + A - alto) * f}px`;

      const emPe = c && W < 700;
      const razao = emPe ? 390 / 600 : 1.6;
      const w = Math.min(W - 2 * p, (H - n - 12 - 72) * razao);
      const h = w / razao;
      video.style.left = '0';
      video.style.width = `${w}px`;
      video.style.height = `${h}px`;
      const s0 = c ? (W < 700 ? 0.74 : 0.8) : Math.min(0.62, (W * 0.47) / w);
      m = {
        w,
        h,
        s0,
        x1: (W - w) / 2,
        y1: c ? n + Math.max(12, (H - n - h - 86) / 2) : n + 12,
        x0: W / 2 - (w * s0) / 2,
        y0: emPe ? Math.min(H - h * s0 - 56, n + tinta + 96) : H - h * s0 - 40,
      };
    },
    fazer(p) {
      const t = su(tr(p, 0, 0.86));
      const s = mix(m.s0, 1, t);
      const x = mix(m.x0, m.x1, t);
      const y = mix(m.y0, m.y1, t);
      video.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
      video.style.borderRadius = `${12 / s}px`;
      nome.style.transform = `translate3d(0,${-su(tr(p, 0, 0.8)) * alturaDaTela() * 0.75}px,0)`;
      const k = tr(p, 0, 0.62);
      const d = k * k * (3 - 2 * k);
      const fora = (el: HTMLElement) => d * (el.offsetWidth + margem() + 80);
      const desce = d * alturaDaTela() * 0.12;
      recomendacao.style.transform = `translate3d(${-fora(recomendacao)}px,${-desce}px,0) rotate(${mix(-3, -13, d)}deg)`;
      resposta.style.transform = `translate3d(${fora(resposta)}px,${desce}px,0) rotate(${mix(3, 13, d)}deg)`;
      controles.style.transform = `translate3d(${mix(x + 14, m.x1, t)}px,${mix(y + m.h * s - 62, m.y1 + m.h + 14, t)}px,0)`;
      controles.style.width = `${m.w}px`;
      const o = tr(p, 0.62, 0.84);
      capitulos.style.opacity = `${o}`;
      capitulos.style.visibility = o ? 'visible' : 'hidden';
    },
  };
}

// O Safari só toca e o Chrome só pula de capítulo se o servidor responder pedaços do arquivo (Range), e hospedagem
// estática nem sempre responde. Por isso o arquivo vem inteiro para a memória; até lá, a capa ocupa o lugar.
function filme(signal: AbortSignal) {
  const video = um<HTMLVideoElement>('.vid video');
  const botoes = todos('.cap-v button');
  const controles = um('.ctl');
  const pausa = um('.pz');
  const estreito = matchMedia(`(max-width:${midia.celularAte}px)`);
  let toca = !calma();
  let naTela = false;
  let baixando: AbortController | undefined;

  const por = (v: boolean) => {
    toca = v;
    controles.classList.toggle('parado', !v);
    pausa.setAttribute('aria-label', v ? 'Pausar vídeo' : 'Tocar vídeo');
    andar();
  };
  const andar = () => {
    if (!toca || !naTela) return video.pause();
    if (!video.src) return void baixar();
    // o iPhone em pouca energia não deixa tocar sozinho: o botão volta a oferecer o play
    video.play().catch((e: unknown) => {
      if (e instanceof DOMException && e.name === 'NotAllowedError') por(false);
    });
  };
  const soltar = () => {
    baixando?.abort();
    baixando = undefined;
    if (video.src) URL.revokeObjectURL(video.src);
  };
  const baixar = async () => {
    if (baixando) return;
    const esta = (baixando = new AbortController());
    try {
      const r = await fetch(`${estreito.matches ? midia.celular : midia.computador}.mp4`, { signal: esta.signal });
      if (!r.ok) throw new Error(`Vídeo da home: ${r.status}`);
      const arquivo = await r.blob();
      const em = video.currentTime;
      video.src = URL.createObjectURL(arquivo);
      video.currentTime = em;
      baixando = undefined;
      andar();
    } catch (e) {
      if (esta.signal.aborted) return;
      baixando = undefined;
      console.error(e);
      por(false);
    }
  };
  const marcar = () => {
    const t = video.currentTime;
    const atual = midia.capitulos.findLastIndex(({ em }) => t >= em);
    midia.capitulos.forEach(({ em }, i) => {
      const fim = midia.capitulos[i + 1]?.em ?? (video.duration || Infinity);
      botoes[i]?.classList.toggle('on', i === atual);
      botoes[i]?.style.setProperty('--t', `${lim((t - em) / (fim - em))}`);
    });
  };

  // o React não escreve muted no HTML, e sem ele o navegador não deixa tocar sozinho
  video.muted = true;
  pausa.addEventListener('click', () => por(!toca), { signal });
  botoes.forEach((b, i) =>
    b.addEventListener(
      'click',
      () => {
        video.currentTime = midia.capitulos[i]?.em ?? 0;
        marcar();
        if (!video.src) void baixar();
      },
      { signal },
    ),
  );
  estreito.addEventListener(
    'change',
    () => {
      if (!video.src && !baixando) return;
      soltar();
      void baixar();
    },
    { signal },
  );
  const ver = new IntersectionObserver((l) => {
    naTela = l.at(-1)?.isIntersecting ?? false;
    andar();
  });
  ver.observe(video);
  marcar();
  por(toca);
  const relogio = setInterval(marcar, 50);
  signal.addEventListener('abort', () => {
    clearInterval(relogio);
    ver.disconnect();
    video.pause();
    soltar();
    video.removeAttribute('src');
  });
}

// Medidas da foto /telas/nina.webp, em px de uma tela de 390: trocou a foto, mede de novo.
const ALTURA_DA_PAGINA = 1360;
const BOTAO_CONCORDO = 1050.1;

// B. "Faltam 34": o celular sobe com a rolagem. O toque é um momento só: dali o preto abre, o recibo entra e o
// número cai no tempo da animação (home.css), para a cena nunca ficar parada no meio se a rolagem parar.
function faltam(signal: AbortSignal): Cena {
  const secao = um('#faltam');
  const palco = um('.palco', secao);
  const cel = um('.cel');
  const antes = um('.i1');
  const dedo = um('.dedo');
  const aperto = um('.aper');
  const preto = um('.brk');
  const palavra = um('.pF');
  const numero = um('.pN');
  // a barra do topo espera o preto chegar perto dela na ida, e sair na volta
  let respondeu = false;
  let cobriu: ReturnType<typeof setTimeout> | undefined;
  signal.addEventListener('abort', () => clearTimeout(cobriu));
  let m = { W: 0, H: 0, k: 1, bd: 0, hh: 0, rol: 0, top: 0, s0: 1, f: 0, fx0: 0, fx1: 0, nx0: 0, nx1: 0, y0: 0, y1: 0 };

  // parado, o celular é só imagem; o toque só existe com a cena presa
  (cel as HTMLButtonElement).disabled = false;
  cel.addEventListener(
    'click',
    () => scrollTo({ top: secao.offsetTop + (secao.offsetHeight - palco.offsetHeight) * 0.86, behavior: calma() ? 'auto' : 'smooth' }),
    { signal },
  );

  return {
    medir() {
      const W = innerWidth;
      const H = alturaDaTela();
      const n = alturaNav();
      const p = margem();
      const c = celular();
      const topo = c ? n + Math.min(W * 0.24, 150) : n + 14;
      const sobra = H - topo - (c ? 16 : 30);
      // u é 1 mm do aparelho; o resto do desenho sai daí (home.css)
      const u = Math.min(sobra / 163.4, 820 / 163.4, (c ? W - 2 * p - 30 : 400) / 78);
      const cw = u * 78;
      const ch = u * 163.4;
      const top = topo + (sobra - ch) / 2;
      const bd = u * 2.55;
      const k = (u * 72.9) / 390;
      cel.style.setProperty('--u', `${u}px`);
      const hh = 55 * k;
      const vis = ch - 2 * bd - hh;
      dedo.style.width = dedo.style.height = `${46 * k}px`;
      Object.assign(aperto.style, { left: `${16 * k}px`, width: `${358 * k}px`, height: `${52 * k}px`, borderRadius: `${8 * k}px` });

      for (const e of [palavra, numero]) e.style.fontSize = '100px';
      const f1 = palavra.offsetWidth;
      const n1 = numero.offsetWidth;
      const g = 24;
      const f = c
        ? (100 * (W - 2 * p)) / (f1 + n1 + g)
        : Math.min((100 * ((W - cw) / 2 - p - Math.max(24, W * 0.028))) / f1, H * 0.34);
      const z = f / 100;
      for (const e of [palavra, numero]) e.style.fontSize = `${f}px`;
      const fw = f1 * z;
      const nw = n1 * z;
      const s0 = c ? 1 : Math.min((W - 2 * p) / ((f1 + n1 + g) * z), (H * 0.52) / f);
      const fx0 = (W - (fw + nw + g * z) * s0) / 2;
      const nx0 = fx0 + (fw + g * z) * s0;
      m = {
        W,
        H,
        k,
        bd,
        hh,
        rol: Math.max(0, ALTURA_DA_PAGINA * k - vis),
        top,
        s0,
        f,
        fx0,
        nx0,
        fx1: c ? fx0 : p,
        nx1: c ? nx0 : W - p - nw,
        y0: (H + n) / 2 - (f * s0) / 2,
        y1: c ? n + (topo - n - f) / 2 : (H + n) / 2 - f / 2,
      };
    },
    fazer(p) {
      const t = su(tr(p, 0.03, 0.3));
      const s = mix(m.s0, 1, t);
      const y = mix(m.y0, m.y1, t);
      palavra.style.transform = `translate3d(${mix(m.fx0, m.fx1, t)}px,${y}px,0) scale(${s})`;
      numero.style.transform = `translate3d(${mix(m.nx0, m.nx1, t)}px,${y}px,0) scale(${s})`;
      const s1 = sai(tr(p, 0.13, 0.42));
      const toque = tr(p, 0.5, 0.58);
      const aperta = Math.sin(toque * Math.PI);
      cel.style.transform = `translate3d(0,${mix(m.H + 40, m.top, s1)}px,0) rotate(${mix(7, 0, s1)}deg) scale(${1 - 0.018 * aperta})`;
      cel.style.visibility = s1 > 0 ? 'visible' : 'hidden';
      const rola = su(tr(p, 0.34, 0.5));
      antes.style.transform = `translate3d(0,${m.hh - m.rol * rola}px,0)`;
      const by = m.hh - m.rol + BOTAO_CONCORDO * m.k;
      aperto.style.top = `${by}px`;
      aperto.style.opacity = `${0.28 * aperta}`;
      const chega = sai(tr(p, 0.42, 0.52));
      const d = 46 * m.k;
      dedo.style.opacity = `${p < 0.56 ? tr(p, 0.42, 0.5) : 0}`;
      dedo.style.transform = `translate3d(${195 * m.k + m.bd - d / 2 + mix(90 * m.k, 0, chega)}px,${by + m.bd + 26 * m.k - d / 2 + mix(110 * m.k, 0, chega)}px,0) scale(${1 - 0.22 * aperta})`;
      const ty = m.top + m.bd + by + 26 * m.k;
      preto.style.setProperty('--y', `${ty}px`);
      preto.style.setProperty('--raio', `${Math.hypot(m.W / 2, Math.max(ty, palco.offsetHeight - ty)) + 2}px`);
      if (respondeu === p >= 0.56) return;
      respondeu = !respondeu;
      palco.classList.toggle('resp', respondeu);
      clearTimeout(cobriu);
      cobriu = setTimeout(() => {
        secao.dataset.esc = palco.dataset.esc = respondeu ? '1' : '0';
        dispatchEvent(new Event('navbar:olhar'));
      }, respondeu ? 480 : 240);
    },
  };
}

// D. o toque em Concordo vira folha, a folha entra na ficha e a linha cresce até a próxima seção
function registro(): Cena {
  const secao = um('#registro');
  const palco = um('.palco', secao);
  const folha = um('.fol');
  const f1 = um('.f1');
  const f2 = um('.f2');
  const f3 = um('.f3');
  const direita = um('.dir');
  const pagina = um('.pgc');
  const ficha = um('.fic');
  const grade = um('.rg');
  const passos = todos('.rg ol li');
  const muda = um('#muda');
  type Caixa = { x: number; y: number; w: number; h: number; r: number };
  const vazia: Caixa = { x: 0, y: 0, w: 0, h: 0, r: 0 };
  let c: [Caixa, Caixa, Caixa, Caixa] = [vazia, vazia, vazia, vazia];

  const onde = (e: HTMLElement) => {
    let x = 0;
    let y = 0;
    let n: Element | null = e;
    while (n instanceof HTMLElement && n !== palco) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent;
    }
    return { x, y };
  };

  return {
    medir() {
      const dr = onde(direita);
      const meio = (w: number, h: number) => ({
        x: dr.x + direita.offsetWidth / 2 - w / 2,
        y: dr.y + direita.offsetHeight * (celular() ? 0.46 : 0.5) - h / 2,
      });
      const botao = um('.s1', pagina);
      const linha = um('.s3', ficha);
      const pg = meio(pagina.offsetWidth, pagina.offsetHeight);
      const fc = meio(ficha.offsetWidth, ficha.offsetHeight);
      c = [
        { x: pg.x + botao.offsetLeft + 1, y: pg.y + botao.offsetTop + 1, w: botao.offsetWidth, h: botao.offsetHeight, r: 8 },
        { ...meio(f2.offsetWidth, f2.offsetHeight), w: f2.offsetWidth, h: f2.offsetHeight, r: 12 },
        { x: fc.x + 1, y: fc.y + linha.offsetTop + 1, w: ficha.offsetWidth - 2, h: linha.offsetHeight, r: 0 },
        { x: 0, y: 0, w: innerWidth, h: alturaDaTela(), r: 0 },
      ];
      f3.style.width = `${c[2].w}px`;
    },
    fazer(p) {
      const t1 = su(tr(p, 0.08, 0.24));
      const t2 = su(tr(p, 0.36, 0.52));
      const t3 = su(tr(p, 0.6, 0.84));
      const L = (k: keyof Caixa) => mix(mix(mix(c[0][k], c[1][k], t1), c[2][k], t2), c[3][k], t3);
      const cinza = Math.round(mix(10, 255, tr(t1, 0.1, 0.75)));
      const sombra = Math.max(Math.sin(tr(p, 0.12, 0.5) * Math.PI), t3 * (1 - tr(p, 0.8, 0.9)));
      Object.assign(folha.style, {
        transform: `translate3d(${L('x')}px,${L('y')}px,0)`,
        width: `${L('w')}px`,
        height: `${L('h')}px`,
        borderRadius: `${L('r') + Math.sin(t3 * Math.PI) * 16}px`,
        background: `rgb(${cinza},${cinza},${cinza})`,
        boxShadow: `0 ${40 * sombra}px ${100 * sombra}px -20px rgba(0,0,0,${0.3 * sombra}),0 0 0 1px rgba(201,201,201,${tr(t1, 0.5, 1) * (1 - t2)})`,
      });
      f1.style.opacity = `${1 - tr(t1, 0, 0.25)}`;
      f2.style.opacity = `${tr(t1, 0.6, 1) * (1 - tr(t2, 0.05, 0.4))}`;
      f3.style.opacity = `${tr(t2, 0.6, 1) * (1 - tr(t3, 0.3, 0.8))}`;
      pagina.style.opacity = `${1 - tr(p, 0.1, 0.2)}`;
      pagina.style.transform = `translate(-50%,-50%) scale(${mix(1, 0.95, t1)})`;
      pagina.style.visibility = p > 0.21 ? 'hidden' : 'visible';
      const entra = su(tr(p, 0.32, 0.5));
      ficha.style.opacity = `${entra}`;
      ficha.style.transform = `translate(-50%,calc(-50% + ${mix(alturaDaTela() * 0.3, 0, entra)}px))`;
      grade.style.transform = `scale(${mix(1, 0.9, t3)})`;
      grade.style.opacity = `${1 - tr(p, 0.68, 0.82)}`;
      muda.style.opacity = `${tr(p, 0.74, 0.9)}`;
      muda.style.pointerEvents = p < 0.85 ? 'none' : '';
      const k = p < 0.12 ? 0 : p < 0.42 ? 1 : 2;
      passos.forEach((e, i) => {
        e.classList.toggle('on', i <= k);
        e.classList.toggle('at', i === k);
      });
    },
  };
}

// C. "Cobre só quem falta": toca uma vez quando aparece; "Ver de novo" repete
function cobre(signal: AbortSignal) {
  const janela = um('.jan');
  const cursor = um<SVGElement>('.cur');
  const [beto, seguinte] = todos('.li');
  const escrevendo = um('.es p');
  const enviar = um('.es .bt');
  const abrir = um('.li .bt');
  const resposta = um('.a1');
  const primeira = um('.a0');
  const digito = um('.jl .dg i');
  if (!beto || !seguinte) return;
  const TEXTO = 'Oi, Beto! Falta só a sua resposta. Consegue ver hoje?';
  let vez = 0;

  const apontar = (e: HTMLElement) => {
    const r = e.getBoundingClientRect();
    const j = janela.getBoundingClientRect();
    cursor.style.transform = `translate(${r.left - j.left + r.width * 0.62}px,${r.top - j.top + r.height * 0.55}px)`;
  };
  const zerar = () => {
    janela.classList.remove('con');
    beto.className = 'li at';
    seguinte.classList.remove('at');
    escrevendo.textContent = '';
    escrevendo.classList.remove('dg2');
    resposta.classList.remove('v');
    primeira.classList.remove('v');
    digito.style.marginTop = '0';
    cursor.style.opacity = '0';
  };
  const final = () => {
    zerar();
    janela.classList.toggle('con', !celular());
    beto.classList.add('sai');
    seguinte.classList.add('at');
    primeira.classList.add('v');
    resposta.classList.add('v');
    digito.style.marginTop = '-1em';
  };
  const encenar = async () => {
    const minha = ++vez;
    // espera e diz se esta encenação ainda é a atual
    const espera = (ms: number) =>
      new Promise<boolean>((r) => setTimeout(() => r(minha === vez && !signal.aborted), ms));
    zerar();
    if (!(await espera(500))) return;
    cursor.style.opacity = '1';
    apontar(abrir);
    if (!(await espera(1000))) return;
    abrir.classList.add('ap');
    if (!(await espera(200))) return;
    abrir.classList.remove('ap');
    janela.classList.add('con');
    primeira.classList.add('v');
    if (!(await espera(800))) return;
    escrevendo.classList.add('dg2');
    apontar(enviar);
    for (const letra of TEXTO) {
      escrevendo.textContent += letra;
      if (!(await espera(24))) return;
    }
    if (!(await espera(550))) return;
    apontar(enviar);
    if (!(await espera(500))) return;
    enviar.classList.add('ap');
    if (!(await espera(200))) return;
    enviar.classList.remove('ap');
    escrevendo.textContent = '';
    escrevendo.classList.remove('dg2');
    resposta.classList.add('v');
    cursor.style.opacity = '0';
    if (!(await espera(1300))) return;
    janela.classList.remove('con');
    if (!(await espera(1000))) return;
    beto.classList.add('ok');
    if (!(await espera(1500))) return;
    beto.classList.add('sai');
    digito.style.marginTop = '-1em';
    if (!(await espera(600))) return;
    seguinte.classList.add('at');
  };

  um('.dnv').addEventListener('click', () => (calma() ? final() : void encenar()), { signal });
  if (calma()) {
    final();
    return;
  }
  zerar();
  const ver = new IntersectionObserver(
    (l) => {
      if (!l[0]?.isIntersecting) return;
      ver.disconnect();
      void encenar();
    },
    { threshold: 0.55 },
  );
  ver.observe(janela);
  signal.addEventListener('abort', () => ver.disconnect());
}
