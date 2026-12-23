import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium, webkit } from 'playwright';

const url = 'http://127.0.0.1:4173/';
const telas = {
  celular: { viewport: { width: 393, height: 700 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  computador: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};
mkdirSync('saida', { recursive: true });
const resultado = [];
const pct = (l, p) => [...l].sort((a, b) => a - b)[Math.floor((l.length - 1) * p)];
const estado = () => ({
  y: Math.round(scrollY),
  nav: getComputedStyle(document.querySelector('.navbar')).backgroundColor,
  pilula: getComputedStyle(document.querySelector('.navbar-pilula')).backgroundColor,
  secao: document.querySelector('.navbar-secao')?.textContent ?? null,
  body: getComputedStyle(document.body).backgroundColor,
  presas: [...document.querySelectorAll('.cena')].filter((c) => getComputedStyle(c).position === 'sticky').length,
});

for (const [nome, motor] of Object.entries({ chromium, webkit }).filter(([n]) => n === process.env.MOTOR)) {
  const nav = await motor.launch();
  for (const [tela, opcoes] of Object.entries(telas)) {
    const p = await (await nav.newContext(opcoes)).newPage();
    const erros = [];
    p.on('pageerror', (e) => erros.push(e.message));
    await p.goto(url, { waitUntil: 'networkidle' });
    // carrega as fotos preguiçosas antes de medir
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 40)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(1200);
    let cdp, antes;
    const metricas = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
    if (nome === 'chromium') {
      cdp = await p.context().newCDPSession(p);
      await cdp.send('Performance.enable');
      if (tela === 'celular') await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      antes = await metricas();
    }
    const quadros = await p.evaluate(async () => {
      const t = []; const ini = document.getElementById('historico').getBoundingClientRect().top + scrollY - innerHeight * 0.9; const fim = ini + 2600; scrollTo({ top: ini, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 400)); let ultimo = performance.now();
      for (let y = ini; y < fim; y += 14) {
        scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(r));
        const agora = performance.now(); t.push(agora - ultimo); ultimo = agora;
      }
      return t.slice(1);
    });
    const linha = { motor: nome, tela, quadros: quadros.length, p50: pct(quadros, .5), p95: pct(quadros, .95), pior: Math.max(...quadros), acimaDe20ms: quadros.filter((q) => q > 20).length };
    if (cdp) {
      const d = await metricas(); const dif = (k) => +(((d[k] - antes[k]) * 1000) / quadros.length).toFixed(3);
      Object.assign(linha, { estiloPorQuadro: dif('RecalcStyleDuration'), layoutPorQuadro: dif('LayoutDuration'), scriptPorQuadro: dif('ScriptDuration'), tarefaPorQuadro: dif('TaskDuration') });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    }
    await p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await p.waitForTimeout(900);
    linha.fim = await p.evaluate(estado);
    await p.screenshot({ path: `saida/${nome}-${tela}-fim.jpg`, type: 'jpeg', quality: 60 });
    // troca de cor do menu, quadro a quadro, ao entrar na cena preta
    const alvo = await p.evaluate(() => { const e = document.getElementById('carteira'); return Math.round(e.getBoundingClientRect().top + scrollY); });
    await p.evaluate((y) => scrollTo({ top: y - 200, behavior: 'instant' }), alvo);
    await p.waitForTimeout(700);
    linha.antesDaTroca = await p.evaluate(estado);
    await p.screenshot({ path: `saida/${nome}-${tela}-sobe.jpg`, type: 'jpeg', quality: 60 });
    linha.troca = await p.evaluate(async (y) => {
      const s = []; const pega = (rot) => { const n = document.querySelector('.navbar'); s.push([rot, getComputedStyle(n).backgroundColor, getComputedStyle(document.querySelector('.navbar-pilula')).backgroundColor, getComputedStyle(n).color]); };
      const ini = performance.now(); scrollTo({ top: y - 20, behavior: 'instant' });
      while (performance.now() - ini < 450) { await new Promise((r) => requestAnimationFrame(r)); pega(Math.round(performance.now() - ini)); }
      return s.filter((_, i) => i % 3 === 0);
    }, alvo);
    // barra do Safari abrindo no meio da rolagem: a cena presa não pode andar
    if (tela === 'celular') {
      await p.evaluate((y) => scrollTo({ top: y - 300, behavior: 'instant' }), alvo);
      await p.waitForTimeout(500);
      const topo = () => p.evaluate(() => +document.querySelector('[data-cena="abertura"]').getBoundingClientRect().top.toFixed(1));
      const a = await topo();
      // só innerHeight muda no iPhone; svh fica igual
      await p.evaluate(() => { Object.defineProperty(window, 'innerHeight', { configurable: true, value: innerHeight + 82 }); dispatchEvent(new Event('resize')); });
      await p.waitForTimeout(400);
      linha.presaAntesDepoisDaBarra = [a, await topo()];
    }
    linha.erros = erros;
    resultado.push(linha);
    await p.context().close();
  }
  await nav.close();
}
writeFileSync(`saida/${process.env.MOTOR}.json`, JSON.stringify(resultado, null, 1));
console.log('RESULTADO ' + JSON.stringify(resultado));
