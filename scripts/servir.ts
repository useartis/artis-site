import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(fileURLToPath(new URL('../out', import.meta.url)));
const porta = Number(process.env.PORT ?? 4173);
const tipos: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
};

createServer((pedido, resposta) => {
  const caminho = new URL(pedido.url ?? '/', 'http://local').pathname;
  const alvo = resolve(join(raiz, caminho));
  const arquivo = [alvo, `${alvo}.html`, join(alvo, 'index.html')].find(
    (c) => (c === raiz || c.startsWith(raiz + sep)) && existsSync(c) && statSync(c).isFile(),
  );
  if (!arquivo) {
    resposta.writeHead(404).end('Não encontrado');
    return;
  }
  resposta.writeHead(200, { 'content-type': tipos[extname(arquivo)] ?? 'application/octet-stream' });
  createReadStream(arquivo).pipe(resposta);
}).listen(porta, '127.0.0.1', () => console.log(`http://127.0.0.1:${porta}`));
