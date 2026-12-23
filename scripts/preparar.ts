import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/config/site.ts';
import { arquivosDeFoto } from '../src/lib/fotos.ts';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const destino = join(raiz, 'public', 'fotos');

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, 'pessoas'), { recursive: true });

for (const arquivo of arquivosDeFoto(site.fotos)) {
  cpSync(join(raiz, 'imagens', arquivo), join(destino, arquivo));
}

console.log(`Fotos preparadas: ${site.fotos}.`);
