import { chromium, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import { extname } from 'node:path';
const tipos = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.avif':'image/avif','.jpg':'image/jpeg','.woff2':'font/woff2' };
createServer(async (q, r) => { const u = q.url.split('?')[0]; try { const b = await readFile('out' + (u === '/' ? '/index.html' : u)); r.setHeader('content-type', tipos[extname(u === '/' ? '.html' : u)] ?? 'text/html'); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(4302);
await mkdir('saida', { recursive: true });
const nome = process.env.MOTOR, b = await { chromium, webkit }[nome].launch(), log = { erros: [] };
const chegar = (p) => p.evaluate(() => { const c = document.querySelector('[data-cena="ia"]'); const y = document.getElementById('ia').getBoundingClientRect().top + scrollY; scrollTo({ top: y + Math.max(0, c.offsetHeight - innerHeight), behavior: 'instant' }); });
async function abrir(o) { const c = await b.newContext(o); const p = await c.newPage(); p.on('pageerror', e => log.erros.push(String(e))); await p.goto('http://localhost:4302/'); await p.waitForTimeout(1200); return [c, p]; }
async function filmar(n, o, fotos) {
  const [c, p] = await abrir({ ...o, recordVideo: { dir: 'video', size: o.gravar ?? o.viewport } });
  const t0 = Date.now(); log[n + 'Inicio'] = t0; await chegar(p);
  for (let i = 0; i < (fotos ? 14 : 19); i++) { await p.waitForTimeout(650); if (fotos) await p.screenshot({ path: `saida/cena-${nome}-${n}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 60 }); }
  await c.close(); await rename(await p.video().path(), `saida/cena-${nome}-${n}.webm`);
}
async function medir() {
  const [c, p] = await abrir({ viewport: { width: 393, height: 760 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const cdp = await c.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await chegar(p);
  log.quadros = await p.evaluate(async () => { const d = [], onde = []; const ini = performance.now(); let a = ini; const f = a + 11500; while (a < f) { const t = await new Promise(requestAnimationFrame); d.push(t - a); if (t - a > 20) onde.push([Math.round(a - ini), Math.round(t - a)]); a = t; } d.shift(); d.sort((x, y) => x - y); return { onde, n: d.length, media: d.reduce((x, y) => x + y) / d.length, p95: d[Math.floor(d.length * .95)], pior: d.at(-1), acima20: d.filter(x => x > 20).length }; });
  await c.close();
}
const cel = { viewport: { width: 393, height: 760 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
if (nome === 'chromium') { await medir(); log.primeira = log.quadros; await medir(); }
await filmar('celular', cel, true);
if (nome === 'chromium') { await filmar('filme', { viewport: { width: 786, height: 1520 }, gravar: { width: 786, height: 1520 } }, false).catch(e => log.erros.push(String(e))); await filmar('computador', { viewport: { width: 1440, height: 900 } }, true); }
const [c, p] = await abrir({ viewport: { width: 393, height: 760 }, reducedMotion: 'reduce' }); await chegar(p); await p.waitForTimeout(400); await p.screenshot({ path: `saida/cena-${nome}-parado.jpg`, type: 'jpeg', quality: 60 });
await writeFile(`saida/cena-${nome}.json`, JSON.stringify(log)); await b.close(); process.exit(0);



