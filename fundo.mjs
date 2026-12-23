import { chromium, webkit, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
const tipos = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.avif':'image/avif','.jpg':'image/jpeg','.woff2':'font/woff2' };
createServer(async (q, r) => { const u = q.url.split('?')[0]; try { const b = await readFile('out' + (u === '/' ? '/index.html' : u)); r.setHeader('content-type', tipos[extname(u === '/' ? '.html' : u)] ?? 'text/html'); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(4301);
await mkdir('saida', { recursive: true });
const nome = process.env.MOTOR, b = await { chromium, webkit }[nome].launch();
const p = await (await b.newContext({ ...devices['iPhone 14'], deviceScaleFactor: 1 })).newPage();
await p.goto('http://localhost:4301/'); await p.waitForTimeout(2000);
const saida = await p.evaluate(async () => {
  const cores = []; let ultima = '', viva = true;
  const olhar = () => { const c = getComputedStyle(document.body).backgroundColor; if (c !== ultima) cores.push([Math.round(scrollY), ultima = c]); if (viva) requestAnimationFrame(olhar); };
  olhar();
  const fim = document.documentElement.scrollHeight - innerHeight;
  for (let y = 0; y < fim; y += 60) { scrollTo(0, y); await new Promise(requestAnimationFrame); }
  await new Promise(r => setTimeout(r, 1000)); viva = false; return cores;
});
await writeFile(`saida/fundo-${nome}.json`, JSON.stringify(saida)); await b.close(); process.exit(0);
