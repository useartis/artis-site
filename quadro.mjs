import { chromium, webkit, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
const tipos = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.avif':'image/avif','.jpg':'image/jpeg','.woff2':'font/woff2' };
const csp = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'";
createServer(async (q, r) => {
  const u = q.url.split('?')[0];
  if (u === '/') { r.setHeader('content-type','text/html'); return r.end('<meta name=viewport content="width=device-width"><style>*{margin:0}html,body{height:100%}iframe{border:0;width:100%;height:100%;display:block}</style><iframe sandbox="allow-scripts allow-same-origin" src="/a/b/index.html"></iframe>'); }
  try { const b = await readFile('rel' + u.replace('/a/b', '')); if (!u.startsWith('/a/b/')) throw 0; r.setHeader('content-type', tipos[extname(u)] ?? 'application/octet-stream'); r.setHeader('content-security-policy', csp); r.end(b); }
  catch { r.statusCode = 404; r.end('nada'); }
}).listen(4300);
await mkdir('saida', { recursive: true });
const nome = process.env.MOTOR, motor = { chromium, webkit }[nome];
const b = await motor.launch(); const c = await b.newContext({ ...devices['iPhone 14'] }); const p = await c.newPage();
const log = { erros: [], falhas: [], cores: [] };
p.on('pageerror', e => log.erros.push(String(e).slice(0, 400)));
p.on('console', m => m.type() === 'error' && log.erros.push(m.text().slice(0, 400)));
p.on('response', r => r.status() >= 400 && log.falhas.push(r.status() + ' ' + r.url()));
await p.goto('http://localhost:4300/'); await p.waitForTimeout(3000);
const f = p.frames()[1];
log.alturas = await f.evaluate(() => [innerHeight, document.documentElement.scrollHeight]);
const [vh, total] = log.alturas, n = 12;
for (let i = 0; i <= n; i++) {
  await f.evaluate(y => scrollTo(0, y), Math.round((total - vh) * i / n)); await p.waitForTimeout(1100);
  log.cores.push(await f.evaluate(() => [scrollY, getComputedStyle(document.body).backgroundColor, getComputedStyle(document.querySelector('header')).color, [...document.images].filter(i => i.complete && !i.naturalWidth).length]));
  if (i % 3 === 0) await p.screenshot({ path: `saida/${nome}-${i}.png` });
}
await writeFile(`saida/${nome}.json`, JSON.stringify(log, null, 1)); await b.close(); process.exit(0);
