import { gsap, ScrollTrigger } from './gsap.ts';

const visivel = (el: Element) => el instanceof HTMLElement && el.offsetParent !== null;

// Toca quando a cena cobre boa parte da tela e recomeça quando a pessoa volta para ela.
function aoEntrar(cena: string, roteiro: gsap.core.Timeline, start: ScrollTrigger.Vars['start'] = 'top 45%') {
  roteiro.pause(0);
  ScrollTrigger.create({
    trigger: `#${cena}`,
    start,
    endTrigger: `[data-cena="${cena}"]`,
    end: 'bottom top',
    onEnter: () => roteiro.restart(),
    onEnterBack: () => roteiro.restart(),
  });
}

function pontinhos(roteiro: gsap.core.Timeline, balao: gsap.TweenTarget, bolinhas: Element[], segundos: number) {
  roteiro
    .set(balao, { autoAlpha: 1 })
    .fromTo(balao, { scale: 0.7 }, { scale: 1, duration: 0.25, ease: 'back.out(2)' }, '<')
    .fromTo(
      bolinhas,
      { y: 0, opacity: 0.35 },
      { y: -5, opacity: 1, duration: 0.3, ease: 'sine.inOut', stagger: { each: 0.15, repeat: Math.round(segundos / 0.6) * 2 - 1, yoyo: true } },
      '<',
    )
    .set(balao, { autoAlpha: 0 });
}

function escrever(roteiro: gsap.core.Timeline, alvo: Element, segundos: number) {
  const texto = alvo.textContent ?? '';
  const letras = { n: 0 };
  roteiro
    .call(() => void (alvo.textContent = ''), [], '<')
    .to(letras, { n: texto.length, duration: segundos, ease: 'none', onUpdate: () => void (alvo.textContent = texto.slice(0, Math.round(letras.n))) });
}

// A primeira mensagem entra ao abrir a página; o resto espera a conversa aparecer na tela.
function conversa(q: gsap.utils.SelectorFunc, raiz: HTMLElement) {
  const [primeira, ...seguintes] = q('.balao-enviado').filter(visivel);
  const enviar = (roteiro: gsap.core.Timeline, balao: Element) =>
    roteiro
      .from(balao.previousElementSibling, { opacity: 0, duration: 0.25 })
      .from(balao, { autoAlpha: 0, y: 18, scale: 0.92, transformOrigin: '100% 100%', duration: 0.45, ease: 'back.out(1.5)' }, '<0.1');
  const abertura = enviar(gsap.timeline({ delay: 0.4 }), primeira!);
  const roteiro = gsap.timeline({ paused: true }).to({}, { duration: 0.3 });
  ScrollTrigger.create({ trigger: raiz, start: 'center 85%', once: true, onEnter: () => void abertura.then(() => roteiro.play()) });
  for (const balao of seguintes) enviar(roteiro, balao).to({}, { duration: 0.45 });
  const [recebida] = q('.recebida');
  roteiro
    .from(recebida!.previousElementSibling, { opacity: 0, duration: 0.25 })
    .from(q('.foto-mensagem'), { autoAlpha: 0, scale: 0.5, duration: 0.3, ease: 'back.out(2)' }, '<')
    .set(q('.chat-parado'), { autoAlpha: 0 })
    .set(q('.chat-digitando'), { autoAlpha: 1 });
  pontinhos(roteiro, q('.digitando'), q('.digitando i'), 1.8);
  roteiro
    .set(q('.chat-digitando'), { autoAlpha: 0 })
    .set(q('.chat-parado'), { autoAlpha: 1 })
    .from(q('.balao-recebido'), { autoAlpha: 0, scale: 0.9, transformOrigin: '0% 100%', duration: 0.5, ease: 'back.out(1.4)' });
}

// Começa perto da fala da padaria e abre a câmera até caber a carteira.
function carteira(q: gsap.utils.SelectorFunc) {
  const [grade] = q('.grade-fotos');
  const [padaria] = q('.padaria');
  const [total] = q('.total-conta');
  if (!grade || !padaria || !total) return;
  const foco = () => {
    const g = grade.getBoundingClientRect();
    const p = padaria.getBoundingClientRect();
    return `${p.left - g.left + p.width / 2}px ${p.top - g.top + p.height / 2}px`;
  };
  const conta = { n: 1 };
  const mostrar = () => void (total.textContent = String(Math.round(conta.n)));
  mostrar();
  const roteiro = gsap
    .timeline({ defaults: { ease: 'power3.inOut' } })
    .call(() => void (total.textContent = '1'), [], 0)
    .from(padaria, { scale: 1.5, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.6)' })
    .from(q('.resposta-padaria'), { scale: 0.85, autoAlpha: 0, transformOrigin: '0% 0%', duration: 0.5, ease: 'back.out(1.4)' }, '<0.15')
    .from(grade, { scale: 3.2, transformOrigin: foco(), duration: 1.9 }, '+=0.5')
    .from(grade, { opacity: 0, duration: 0.7, ease: 'power1.in' }, '<')
    .to(conta, { n: 120, duration: 1.9, onUpdate: mostrar }, '<');
  aoEntrar('carteira', roteiro);
}

function cobranca(q: gsap.utils.SelectorFunc) {
  const roteiro = gsap
    .timeline()
    .from(q('.respondeu > .icone'), { scale: 0, duration: 0.3, ease: 'back.out(2)', stagger: { amount: 0.9 } })
    .from(q('.legenda li'), { opacity: 0, y: 10, duration: 0.4, stagger: 0.12 }, '-=0.3');
  aoEntrar('cobranca', roteiro);
}

function resposta(q: gsap.utils.SelectorFunc) {
  const [nome] = q('.campo-nome');
  const [concordo] = q('.escolha.marcada');
  const [toque] = q('.toque');
  const [visor] = q('.visor');
  if (!nome || !concordo || !toque || !visor) return;
  const marcar = (sim: boolean) => () => concordo.classList.toggle('marcada', sim);
  const noBotao = () => {
    const v = visor.getBoundingClientRect();
    const b = concordo.getBoundingClientRect();
    return { x: b.left - v.left + b.width * 0.62, y: b.top - v.top + b.height / 2 };
  };
  const roteiro = gsap.timeline().call(marcar(false), [], 0).set(q('.confirmada'), { autoAlpha: 0, yPercent: 12 }, 0);
  escrever(roteiro, nome, 1);
  marcar(false)();
  nome.textContent = '';
  roteiro
    .fromTo(toque, { x: () => noBotao().x + 60, y: () => noBotao().y + 190, autoAlpha: 0 }, { x: () => noBotao().x, y: () => noBotao().y, autoAlpha: 1, duration: 0.8, ease: 'power2.inOut' }, '+=0.2')
    .to(toque, { scale: 0.7, duration: 0.14 })
    .to(concordo, { scale: 0.96, duration: 0.14 }, '<')
    .call(marcar(true))
    .to([toque, concordo], { scale: 1, duration: 0.2 })
    .to(toque, { autoAlpha: 0, duration: 0.25 })
    .to(q('.confirmada'), { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: 'power3.out' }, '+=0.35')
    .fromTo(q('.confirmada > i'), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, '<0.15')
    .fromTo(q('.confirmada > :not(i)'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, '<0.2');
  aoEntrar('resposta', roteiro);
}

function vantagens(q: gsap.utils.SelectorFunc) {
  const roteiro = gsap
    .timeline()
    .from(q('li'), { opacity: 0, y: 28, duration: 0.55, ease: 'power3.out', stagger: 0.14 })
    .from(q('li i'), { scale: 0, rotate: -40, duration: 0.5, ease: 'back.out(2)', stagger: 0.14 }, 0.15);
  aoEntrar('resposta', roteiro);
}

// Abre na saudação. Cada pergunta é digitada no campo e sobe dele para a conversa.
function ia(q: gsap.utils.SelectorFunc) {
  const [primeira, segunda] = q('.pergunta');
  const [campo] = q('.ia-perguntar');
  const [digitado] = q('.ia-digitado');
  const [cena] = gsap.utils.toArray<HTMLElement>('[data-cena="ia"]');
  if (!primeira || !segunda || !campo || !digitado || !cena) return;
  const pensa = q('.ia-pensando');
  const enviar = q('.ia-perguntar > i');
  const chegar = { autoAlpha: 0, y: 14, duration: 0.4, ease: 'power3.out' };
  const altura = (el: Element) => el.getBoundingClientRect().top;
  const limpar = () => void (digitado.textContent = '');

  const roteiro = gsap.timeline().call(limpar, [], 0);
  const perguntar = (pergunta: Element) => {
    const texto = pergunta.textContent ?? '';
    const letras = { n: 0 };
    roteiro
      .set(q('.ia-dica'), { autoAlpha: 0 })
      .set(digitado, { autoAlpha: 1 })
      .to(letras, { n: texto.length, duration: texto.length * 0.055, ease: 'none', onUpdate: () => void (digitado.textContent = texto.slice(0, Math.round(letras.n))) })
      .fromTo(enviar, { opacity: 0.35 }, { opacity: 1, duration: 0.2 }, '<')
      .to(enviar, { scale: 0.82, duration: 0.12 }, '+=0.35')
      .set(digitado, { autoAlpha: 0 })
      .call(limpar)
      .set(q('.ia-dica'), { autoAlpha: 1 })
      .to(enviar, { scale: 1, opacity: 0.35, duration: 0.25 })
      .from(pergunta, { y: altura(campo) - altura(pergunta), duration: 0.6, ease: 'power3.out' }, '<')
      .from(pergunta, { autoAlpha: 0, duration: 0.2 }, '<');
  };

  roteiro.to({}, { duration: 0.9 });
  perguntar(primeira);
  roteiro.fromTo(q('.ia-ola'), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -24, duration: 0.3, ease: 'power2.in' }, '<-0.1');
  pontinhos(roteiro, pensa[0]!, q('.ia-pensando:not(.segunda) i'), 1.2);
  roteiro
    .from(q('.ia-total'), chegar)
    .from(q('.barra-ia > span'), { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5, ease: 'power2.inOut', stagger: 0.12 }, '<0.1')
    .from(q('.ia-conversa li, .ia-conversa .apagado').filter(visivel), { ...chegar, stagger: 0.12 }, '<0.3')
    .to({}, { duration: 0.6 });
  perguntar(segunda);
  pontinhos(roteiro, pensa[1]!, q('.ia-pensando.segunda i'), 1.2);
  roteiro.from(q('.rascunho'), { ...chegar, scale: 0.96 });
  // o celular é mais alto que a tela pequena: espera o campo aparecer
  aoEntrar('ia', roteiro, () => `top+=${campo.getBoundingClientRect().bottom - cena.getBoundingClientRect().top + 12} bottom`);
}

function rodape(q: gsap.utils.SelectorFunc, raiz: HTMLElement) {
  gsap.from(q('.rodape-letra > span'), {
    yPercent: 110,
    duration: 0.9,
    ease: 'power4.out',
    stagger: 0.07,
    scrollTrigger: { trigger: raiz, start: 'top 85%', toggleActions: 'play none none reset' },
  });
}

export const roteiros = { conversa, carteira, cobranca, resposta, vantagens, ia, rodape };
