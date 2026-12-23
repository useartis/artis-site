import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { chromium, webkit } from 'playwright';

const motor = process.env.MOTOR;
const nav = await { chromium, webkit }[motor].launch();
const url = 'http://127.0.0.1:4173/';
mkdirSync('saida', { recursive: true });
const cenas = ['abertura', 'carteira', 'numeros', 'painel', 'cobranca', 'resposta', 'historico', 'ia', 'conversa'];
const erros = [];
const foto = (p, n) => p.screenshot({ path: `saida/${n}.jpg`, type: 'jpeg', quality: 55 });

async function rolar(p, alvo, ms) {
  await p.evaluate(async ([alvo, ms]) => {
    const de = scrollY, t0 = performance.now();
    for (;;) {
      const k = Math.min(1, (performance.now() - t0) / ms);
      scrollTo({ top: de + (alvo - de) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2), behavior: 'instant' });
      if (k === 1) return;
      await new Promise((r) => requestAnimationFrame(r));
    }
  }, [alvo, ms]);
}
const topo = (p, id) => p.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top + scrollY), id);

async function visita(nome, opcoes) {
  const ctx = await nav.newContext({ ...opcoes, recordVideo: { dir: 'video', size: opcoes.viewport } });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => erros.push(`${nome}: ${e.message}`));
  p.on('console', (m) => m.type() === 'error' && erros.push(`${nome}: ${m.text()}`));
  await p.goto(url);
  for (const [i, ms] of [[1, 900], [2, 900], [3, 3000], [4, 3000]]) { if (i === 3 && opcoes.isMobile) await rolar(p, 400, 900); await p.waitForTimeout(ms); await foto(p, `${nome}-0-abertura-${i}`); }
  for (const [n, id] of cenas.entries()) {
    if (!n) continue;
    const y = await topo(p, id);
    await rolar(p, y - opcoes.viewport.height * 0.5, 900);
    await foto(p, `${nome}-${n}-${id}-chega`);
    await rolar(p, y, 700);
    const alto = await p.evaluate((id) => document.querySelector(`[data-cena="${id}"]`).offsetHeight - innerHeight, id);
    if (id === 'resposta' || id === 'ia') if (opcoes.isMobile) await rolar(p, y + Math.min(alto, id === 'ia' ? 130 : 330), 500);
    for (let k = 1; k <= (['carteira', 'resposta', 'ia'].includes(id) ? 4 : 1); k++) { await p.waitForTimeout(1300); await foto(p, `${nome}-${n}-${id}-${k}`); }
    if (id === 'cobranca') {
      const botao = p.getByRole('button', { name: 'Abrir no WhatsApp' });
      await botao.scrollIntoViewIfNeeded(); await botao.click(); await p.waitForTimeout(600); await foto(p, `${nome}-4-cobranca-aberta`);
      await p.waitForTimeout(1900); await foto(p, `${nome}-4-cobranca-proximo`);
      for (let k = 0; k < 3; k++) { await p.getByRole('button', { name: 'Pular' }).click(); await p.waitForTimeout(900); }
      await foto(p, `${nome}-4-cobranca-fim`);
    }
    if (alto > 60) { await rolar(p, y + alto, 900); await p.waitForTimeout(id === 'conversa' ? 1500 : 200); await foto(p, `${nome}-${n}-${id}-pe`); }
  }
  await ctx.close();
  renameSync(await p.video().path(), `saida/${nome}.webm`);
}
const celular = visita(`${motor}-celular`, { viewport: { width: 393, height: 700 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await celular;
if (motor === 'chromium') await visita('chromium-computador', { viewport: { width: 1440, height: 900 } });
// quem pede menos movimento vê tudo pronto, sem animação
const p = await (await nav.newContext({ viewport: { width: 393, height: 700 }, reducedMotion: 'reduce' })).newPage();
await p.goto(url); await p.waitForTimeout(500);
await p.screenshot({ path: `saida/${motor}-menos-movimento.jpg`, type: 'jpeg', quality: 40, fullPage: true });
await nav.close();
writeFileSync(`saida/${motor}-erros.json`, JSON.stringify(erros, null, 1));
console.log('ERROS', erros);
