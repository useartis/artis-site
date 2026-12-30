import { um } from './dom.ts';

// o que é comum a todas as páginas. Devolve a função que desliga tudo.
export function iniciarPagina(): () => void {
  const fim = new AbortController();
  const { signal } = fim;
  barraEMenu(signal);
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
    for (const el of document.querySelectorAll('.pula, main, .rod, .fecho')) el.toggleAttribute('inert', abrir);
    barra();
    if (!abrir && devolverFoco) botao.focus({ preventScroll: true });
  };

  menu.inert = true;
  botao.addEventListener('click', () => mudar(!aberto), { signal });
  addEventListener('keydown', (e) => e.key === 'Escape' && aberto && mudar(false), { signal });
  menu.addEventListener(
    'click',
    (e) => e.target instanceof Element && e.target.closest('a') && mudar(false, false),
    { signal },
  );
  signal.addEventListener('abort', () => aberto && mudar(false, false));
  addEventListener('scroll', barra, { passive: true, signal });
  addEventListener('resize', barra, { signal });
  // um palco avisa quando muda de cor sem a página rolar
  addEventListener('navbar:olhar', barra, { signal });
  barra();
  void document.fonts.ready.then(barra);
}
