import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { filme } from '../../src/config/midia.ts';
import { precos } from '../../src/config/planos.ts';
import { site } from '../../src/config/site.ts';
import { texto } from '../../src/lib/pendencias.ts';

const out = fileURLToPath(new URL('../../out/', import.meta.url));
const arquivos = readdirSync(out, { recursive: true, encoding: 'utf8' });
const ler = (arquivo: string) => readFileSync(out + arquivo, 'utf8');

test('o contato abre o e-mail da pessoa, mesmo sem JavaScript, e não diz que enviou', () => {
  const html = ler('contato.html');
  assert.ok(html.includes(`href="mailto:${texto(site.email)}"`));
  assert.doesNotMatch(html, /<form[^>]+(action|method)=|(aviso|mensagem) enviad/i);
});

test('a home prende no máximo quatro telas', () => {
  const css = readFileSync(fileURLToPath(new URL('../../src/components/home/home.css', import.meta.url)), 'utf8');
  // altura de cada cena menos a tela que já se vê
  const telas = [...css.matchAll(/^#(?:abre|faltam|registro)\{height:(\d+)vh\}/gm)].map(([, vh]) => Number(vh) / 100 - 1);
  assert.equal(telas.length, 3);
  assert.ok(telas.reduce((a, b) => a + b) <= 4.0001, String(telas));
});

test('nenhum telefone nem link de conversa é publicado', () => {
  for (const arquivo of arquivos.filter((a) => /\.(html|js|css|svg|txt)$/.test(a))) {
    assert.doesNotMatch(ler(arquivo), /wa\.me|api\.whatsapp\.com|tel:\+?\d|\b55\d{2}9\d{8}\b/i, arquivo);
  }
});

test('a home leva ao contato, à privacidade e aos termos', () => {
  // na home o contato é o formulário do final, na própria página
  for (const trecho of ['href="#falar"', 'id="falar"', 'href="/privacidade"', 'href="/termos"']) assert.ok(ler('index.html').includes(trecho), trecho);
});

test('todo link interno leva a uma página ou arquivo que existe', () => {
  for (const arquivo of arquivos.filter((a) => a.endsWith('.html'))) {
    for (const [, href] of ler(arquivo).matchAll(/href="(\/[^"#?]*)/g)) {
      const alvo = href === '/' ? 'index.html' : (href ?? '').slice(1);
      assert.ok(arquivos.includes(alvo) || arquivos.includes(`${alvo}.html`), `${arquivo}: ${href}`);
    }
  }
});

test('toda foto e toda letra que a página pede existe, e a letra do topo é a mesma do CSS', () => {
  const css = arquivos.filter((a) => a.endsWith('.css')).map(ler).join('');
  for (const [, letra] of css.matchAll(/url\(["']?(\/letras\/[^"')]+)/g)) assert.ok(arquivos.includes((letra ?? '').slice(1)), letra);
  for (const arquivo of arquivos.filter((a) => a.endsWith('.html'))) {
    const html = ler(arquivo);
    for (const [, foto] of html.matchAll(/\s(?:data-)?src(?:set)?="(\/(?:telas|capas)\/[^" ]+)/gi)) assert.ok(arquivos.includes((foto ?? '').slice(1)), `${arquivo}: ${foto}`);
    for (const [link] of html.matchAll(/<link[^>]+as="font"[^>]*>/g)) assert.ok(css.includes(/href="([^"]+)"/.exec(link)?.[1] ?? '?'), `${arquivo}: ${link}`);
  }
});

test('o vídeo da abertura e a capa existem nos dois tamanhos, sem som e leves, e os capítulos cabem nele', () => {
  const html = ler('index.html');
  for (const base of [filme.computador, filme.celular]) {
    for (const tipo of ['avif', 'webp']) {
      assert.ok(arquivos.includes(`${base.slice(1)}.${tipo}`), `${base}.${tipo}`);
      assert.ok(html.includes(`${base}.avif`), base);
    }
    const mp4 = readFileSync(`${out}${base.slice(1)}.mp4`);
    assert.ok(mp4.length < 6_000_000, `${base}.mp4 tem ${mp4.length} bytes; comprima para menos de 6 MB`);
    assert.equal(mp4.indexOf('soun'), -1, `${base}.mp4 tem faixa de som`);
    const mvhd = mp4.indexOf('mvhd');
    const segundos = mp4.readUInt32BE(mvhd + 20) / mp4.readUInt32BE(mvhd + 16);
    const tempos = filme.capitulos.map(({ em }) => em);
    assert.deepEqual(tempos, tempos.toSorted((a, b) => a - b));
    assert.ok((tempos.at(-1) ?? 0) < segundos, `${base}.mp4 dura ${segundos} s`);
  }
});

test('blog, documentação, privacidade e termos saem do Astro com o menu e o rodapé', () => {
  for (const [arquivo, titulo] of [['blog.html', 'Blog'], ['documentacao.html', 'Documentação'], ['privacidade.html', 'Privacidade'], ['termos.html', 'Termos de uso']] as const) {
    const html = ler(arquivo);
    for (const trecho of [`>${titulo}</h1>`, 'class="nav"', 'class="menu"', 'class="rod esc"']) assert.ok(html.includes(trecho), `${arquivo}: ${trecho}`);
  }
});

test('nenhuma página carrega recurso de outro site', () => {
  for (const pagina of arquivos.filter((a) => /\.(html|css)$/.test(a))) {
    assert.doesNotMatch(ler(pagina), /(src|srcset)="(https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|<link[^>]+href="(https?:)?\/\//i, pagina);
  }
});

test('o nome antigo não aparece no que é publicado', () => {
  for (const arquivo of arquivos.filter((a) => /\.(html|js|css|svg|txt)$/.test(a))) {
    assert.doesNotMatch(ler(arquivo), /artha|novelo lab/i, arquivo);
  }
});

test('o menu fechado sai do teclado', () => {
  assert.match(ler('index.html'), /<div class="menu" id="menu" inert="">/);
});

test('sem preço confirmado, nenhum valor em reais vai para a tela', { skip: precos.confirmados }, () => {
  for (const arquivo of arquivos.filter((a) => a.endsWith('.html'))) {
    const texto = ler(arquivo).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(texto, /R\$/, arquivo);
  }
  for (const arquivo of arquivos.filter((a) => /\.(html|js|txt)$/.test(a))) assert.doesNotMatch(ler(arquivo), /R\$\s*\d/, arquivo);
  for (const pagina of ['index.html', 'planos.html']) assert.ok(ler(pagina).includes('Valores em estudo'), pagina);
});

test('no toque, o item do menu não apaga os outros, e no celular os cartões passam de lado', () => {
  const css = readFileSync(fileURLToPath(new URL('../../src/app/globals.css', import.meta.url)), 'utf8');
  assert.doesNotMatch(css.replace(/@media\(hover:hover\)\{.*\}\}/g, ''), /\.gr:hover/);
  assert.match(css, /@media\(max-width:899px\)\{[\s\S]*?\.mca[^{]*\{[^}]*overflow-x:auto/);
});
