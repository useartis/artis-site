import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { precos } from '../src/config/planos.ts';
import { liberado } from '../src/config/publicacao.ts';

// o Next gera out/ e o Astro gera conteudo/dist: publicados juntos, na mesma pasta
const pasta = (caminho: string) => fileURLToPath(new URL(caminho, import.meta.url));
const dist = pasta('../conteudo/dist');
const out = pasta('../out/');

cpSync(dist, out, {
  recursive: true,
  filter: (origem) => liberado.blog || !/^blog(\.html$|\/|$)/.test(relative(dist, origem)),
});

for (const pagina of ['privacidade.html', 'termos.html']) {
  const html = readFileSync(out + pagina, 'utf8');
  writeFileSync(out + pagina, html.replace(/\[CONFIRMAR[^\]<]*\]/g, '<mark>$&</mark>'));
}

// preço sem confirmação não sai, esteja onde estiver
if (!precos.confirmados) {
  for (const arquivo of readdirSync(out, { recursive: true, encoding: 'utf8' })) {
    if (/\.(html|js|txt)$/.test(arquivo) && /R\$(\s|&nbsp;)*\d/.test(readFileSync(out + arquivo, 'utf8'))) {
      throw new Error(`${arquivo} tem preço em reais, mas precos.confirmados é false (src/config/planos.ts).`);
    }
  }
}
