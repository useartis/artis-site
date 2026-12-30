import { linkEmail, mensagem, type Aviso } from './contato.ts';
import { calma, todos, um } from './dom.ts';

// o que é comum a todas as páginas. Devolve a função que desliga tudo.
export function iniciarPagina(): () => void {
  const fim = new AbortController();
  const { signal } = fim;
  const menu = barraEMenu(signal);
  perguntas(signal);
  revelar(signal);
  falar(signal, menu);
  indice(signal);
  passos(signal);
  empresas(signal);
  return () => fim.abort();
}

function barraEMenu(signal: AbortSignal) {
  const html = document.documentElement;
  const nav = um('.nav');
  const botao = um<HTMLButtonElement>('.mb');
  const menu = um('.menu');
  let aberto = false;

  // a barra fica preta quando o que está atrás dela é preto
  const barra = () => {
    const atras = document
      .elementsFromPoint(innerWidth / 2, 42)
      .find((el) => !nav.contains(el) && el.closest('[data-esc],[data-tema],.esc,.clara'))
      ?.closest<HTMLElement>('[data-esc],[data-tema],.esc,.clara');
    const preto = !!atras && !atras.classList.contains('clara') && atras.dataset.esc !== '0';
    nav.classList.toggle('ne', aberto || preto);
    nav.classList.toggle('rol', scrollY > 8);
  };

  const mudar = (abrir: boolean, devolverFoco = true) => {
    aberto = abrir;
    html.classList.toggle('ab', abrir);
    botao.setAttribute('aria-expanded', String(abrir));
    botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    menu.inert = !abrir;
    for (const el of document.querySelectorAll('.pula, main, .rod')) el.toggleAttribute('inert', abrir);
    barra();
    if (!abrir && devolverFoco) botao.focus({ preventScroll: true });
  };

  menu.inert = true;
  botao.addEventListener('click', () => mudar(!aberto), { signal });
  addEventListener('keydown', (e) => e.key === 'Escape' && aberto && mudar(false), { signal });
  // O menu cobre a página até a outra chegar; fecha na saída para não estar aberto quando a pessoa volta.
  addEventListener('pagehide', () => aberto && mudar(false, false), { signal });
  signal.addEventListener('abort', () => aberto && mudar(false, false));
  addEventListener('scroll', barra, { passive: true, signal });
  addEventListener('resize', barra, { signal });
  // um palco avisa quando muda de cor sem a página rolar
  addEventListener('navbar:olhar', barra, { signal });
  barra();
  void document.fonts.ready.then(barra);
  return { fechar: () => aberto && mudar(false, false) };
}

function perguntas(signal: AbortSignal) {
  const itens = todos('.pg');
  for (const item of itens) {
    um('button', item).addEventListener(
      'click',
      () => {
        const abrir = !item.classList.contains('on');
        for (const outro of itens) {
          outro.classList.toggle('on', abrir && outro === item);
          um('button', outro).setAttribute('aria-expanded', String(abrir && outro === item));
        }
      },
      { signal },
    );
  }
}

// marca o que já apareceu na tela, para as linhas e as barras se desenharem
function revelar(signal: AbortSignal) {
  const ver = new IntersectionObserver(
    (l) => {
      for (const x of l) {
        if (!x.isIntersecting && x.boundingClientRect.top > 0) continue;
        x.target.classList.add('vi');
        ver.unobserve(x.target);
      }
    },
    { rootMargin: '0px 0px -14% 0px' },
  );
  for (const e of todos('[data-vi]')) ver.observe(e);
  signal.addEventListener('abort', () => ver.disconnect());
}

// o "A." vai para o lado e o formulário se preenche como demonstração, limpa e fica com a pessoa
function falar(signal: AbortSignal, menu: { fechar: () => void }) {
  const fim = document.querySelector<HTMLElement>('.fim');
  if (!fim) return;
  const form = um<HTMLFormElement>('.fo', fim);
  const campos = todos<HTMLInputElement>('.cpo input', form);
  const opcoes = todos<HTMLInputElement>('.ops input', form);
  const estado = um('.de span', form);
  const exemplo = um<HTMLButtonElement>('.de button', form);
  const enviar = um<HTMLAnchorElement>('.env .bt', form);
  let vez = 0;
  const demonstrando = () => fim.classList.contains('demo');

  const pronto = () => {
    const marcada = opcoes.find((o) => o.checked);
    if (!marcada || demonstrando()) {
      enviar.removeAttribute('href');
      enviar.setAttribute('aria-disabled', 'true');
      return;
    }
    enviar.href = linkEmail(
      fim.dataset.email ?? '',
      mensagem(marcada.value as Aviso, campos.map((c) => [c.dataset.r ?? '', c.value.trim()])),
    );
    enviar.removeAttribute('aria-disabled');
  };
  const esvaziar = () => {
    for (const c of campos) c.value = '';
    for (const o of opcoes) o.checked = false;
    for (const v of todos('.vez', form)) v.classList.remove('vez');
  };
  const limpar = () => {
    fim.classList.remove('demo');
    esvaziar();
    estado.textContent = 'Agora é com você. Preencha o que quiser.';
    exemplo.textContent = 'Ver exemplo';
    pronto();
  };
  const demonstrar = async () => {
    const minha = ++vez;
    const espera = (ms: number) =>
      new Promise<boolean>((r) => setTimeout(() => r(minha === vez && !signal.aborted), ms));
    fim.classList.add('demo');
    estado.textContent = 'Demonstração, com dados de exemplo';
    exemplo.textContent = 'Preencher agora';
    esvaziar();
    pronto();
    if (!(await espera(1100))) return;
    for (const campo of campos) {
      const linha = campo.closest('.cpo');
      linha?.classList.add('vez');
      for (const letra of campo.dataset.exemplo ?? '') {
        campo.value += letra;
        if (!(await espera(48))) return;
      }
      if (!(await espera(260))) return;
      linha?.classList.remove('vez');
    }
    if (opcoes[0]) opcoes[0].checked = true;
    if (!(await espera(1700))) return;
    vez++;
    limpar();
  };
  // qualquer toque no formulário interrompe a demonstração
  const interromper = () => {
    if (!demonstrando()) return;
    vez++;
    limpar();
  };
  const abrir = () => {
    if (fim.classList.contains('on')) return;
    const doCelular = !calma() && matchMedia('(max-width:899px)').matches ? abrirNoCelular(fim, form) : undefined;
    fim.classList.add('on');
    form.inert = false;
    doCelular?.();
    if (calma()) limpar();
    else void demonstrar();
  };

  exemplo.addEventListener(
    'click',
    () => {
      if (!demonstrando()) return void demonstrar();
      interromper();
      campos[0]?.focus();
    },
    { signal },
  );
  const tocou = (e: Event) => e.target instanceof Element && !e.target.closest('.de') && interromper();
  form.addEventListener('pointerdown', tocou, { capture: true, signal });
  form.addEventListener('keydown', (e) => e.key !== 'Tab' && tocou(e), { capture: true, signal });
  form.addEventListener('input', pronto, { signal });
  form.addEventListener('submit', (e) => e.preventDefault(), { signal });

  const ir = () => {
    menu.fechar();
    const y = fim.getBoundingClientRect().top;
    const perto = Math.abs(y) < 160;
    scrollTo({ top: scrollY + y, behavior: perto && !calma() ? 'smooth' : 'instant' });
    abrir();
    history.replaceState(null, '', '#falar');
  };
  for (const botao of todos('[data-fala]')) {
    botao.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        ir();
      },
      { signal },
    );
  }

  if (fim.classList.contains('on')) {
    // a página de contato já chega aberta: a demonstração começa quando o final aparece
    fim.classList.remove('on');
    fim.classList.add('ja', 'on');
    requestAnimationFrame(() => requestAnimationFrame(() => fim.classList.remove('ja')));
    const ver = new IntersectionObserver((l) => {
      if (!l[0]?.isIntersecting) return;
      ver.disconnect();
      if (calma()) limpar();
      else void demonstrar();
    });
    ver.observe(fim);
    signal.addEventListener('abort', () => ver.disconnect());
  } else {
    form.inert = true;
    if (location.hash === '#falar') ir();
  }
}

// No celular o "A." troca de tamanho e de lugar, e isso o CSS não anima: mede antes, mede depois e percorre o caminho.
function abrirNoCelular(fim: HTMLElement, form: HTMLElement) {
  const letra = um('.a>b', fim);
  const botao = um('.a .bt', fim);
  const antes = [letra, botao].map((e) => e.getBoundingClientRect());
  return () => {
    const de = [letra, botao].map((e, i) => {
      const agora = e.getBoundingClientRect();
      const era = antes[i] ?? agora;
      const escala = agora.height ? era.height / agora.height : 1;
      return `translate(${era.left - agora.left}px,${era.top - agora.top}px) scale(${escala})`;
    });
    letra.animate(
      [
        { transform: de[0], transformOrigin: '0 0' },
        { transform: 'none', transformOrigin: '0 0' },
      ],
      { duration: 900, easing: 'cubic-bezier(.65,0,.15,1)' },
    );
    botao.animate(
      [
        { transform: de[1], opacity: 1, visibility: 'visible' },
        { transform: de[1], opacity: 0, visibility: 'visible' },
      ],
      { duration: 260, easing: 'ease-out' },
    );
    Array.from(form.children).forEach((parte, i) =>
      parte.animate(
        [
          { transform: 'translateY(36px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 650, delay: 600 + i * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
      ),
    );
  };
}

// marca no índice a parte que está sendo lida
function indice(signal: AbortSignal) {
  const links = todos<HTMLAnchorElement>('.idx a');
  if (!links.length) return;
  const alvos = [...new Set(links.map((a) => a.hash.slice(1)))].map((id) => document.getElementById(id));
  const olhar = () => {
    let atual = 0;
    alvos.forEach((h, i) => {
      if (h && h.getBoundingClientRect().top < innerHeight * 0.35) atual = i;
    });
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 40) atual = alvos.length - 1;
    // o índice aparece duas vezes: ao lado e, no celular, dentro do menu "Nesta página"
    links.forEach((a, i) => a.toggleAttribute('aria-current', i % alvos.length === atual));
  };
  addEventListener('scroll', olhar, { passive: true, signal });
  for (const a of todos('.nsp a')) {
    a.addEventListener('click', () => a.closest('details')?.removeAttribute('open'), { signal });
  }
  olhar();
}

function passos(signal: AbortSignal) {
  const links = todos('.pas>ol a');
  const pecas = todos('.pcs article');
  if (!links.length) return;
  const olhar = () => {
    let atual = 0;
    pecas.forEach((p, i) => {
      if (p.getBoundingClientRect().top < innerHeight * 0.5) atual = i;
    });
    links.forEach((a, i) => a.classList.toggle('on', i === atual));
  };
  addEventListener('scroll', olhar, { passive: true, signal });
  olhar();
}

// o número de empresas escolhe o plano: o primeiro que comporta a carteira
function empresas(signal: AbortSignal) {
  const controle = document.querySelector<HTMLInputElement>('#emp');
  if (!controle) return;
  const planos = todos('.pl');
  const saida = um('#empn');
  const escolher = () => {
    const n = Number(controle.value);
    const certo = planos.findIndex((p) => n <= Number(p.dataset.ate));
    saida.textContent = controle.value;
    controle.style.setProperty('--p', `${((n - 1) / (Number(controle.max) - 1)) * 100}%`);
    planos.forEach((plano, i) => {
      plano.classList.toggle('d', i === certo);
      plano.classList.toggle('ap', i !== certo);
      um('.cabe', plano).textContent = i === certo ? `Para as suas ${n} empresa${n > 1 ? 's' : ''}` : '';
    });
  };
  controle.addEventListener('input', escolher, { signal });
  escolher();
}
