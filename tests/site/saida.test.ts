import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { precos } from '../../src/config/planos.ts';
import { site } from '../../src/config/site.ts';
import { avisosDeHoje, linkEmail, mensagem } from '../../src/lib/contato.ts';
import { texto } from '../../src/lib/pendencias.ts';

const out = fileURLToPath(new URL('../../out/', import.meta.url));
const arquivos = readdirSync(out, { recursive: true, encoding: 'utf8' });
const ler = (arquivo: string) => readFileSync(out + arquivo, 'utf8');

test('o contato traz o link da primeira mensagem, sem JavaScript', () => {
  const link = linkEmail(texto(site.email), site.nome, mensagem(avisosDeHoje[0], site.nome));
  assert.ok(ler('contato.html').includes(`href="${link.replaceAll('&', '&amp;')}"`));
});

test('nenhum telefone nem link de conversa é publicado', () => {
  for (const arquivo of arquivos.filter((a) => /\.(html|js|css|svg|txt)$/.test(a))) {
    assert.doesNotMatch(ler(arquivo), /wa\.me|api\.whatsapp\.com|tel:\+?\d|\b55\d{2}9\d{8}\b/i, arquivo);
  }
});

test('a home leva ao contato, à privacidade e aos termos', () => {
  for (const href of ['/contato', '/privacidade', '/termos']) assert.ok(ler('index.html').includes(`href="${href}"`), href);
});

test('todo link interno leva a uma página ou arquivo que existe', () => {
  for (const arquivo of arquivos.filter((a) => a.endsWith('.html'))) {
    for (const [, href] of ler(arquivo).matchAll(/href="(\/[^"#?]*)/g)) {
      const alvo = href === '/' ? 'index.html' : (href ?? '').slice(1);
      assert.ok(arquivos.includes(alvo) || arquivos.includes(`${alvo}.html`), `${arquivo}: ${href}`);
    }
  }
});

test('o blog e a documentação saem do Astro com o menu e o rodapé', () => {
  for (const [arquivo, titulo] of [['blog.html', 'Blog.'], ['documentacao.html', 'Documentação.']] as const) {
    const html = ler(arquivo);
    for (const trecho of [titulo, 'class="navbar"', 'class="fecho"']) assert.ok(html.includes(trecho), `${arquivo}: ${trecho}`);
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
  assert.match(ler('index.html'), /<nav class="cortina" id="cortina" aria-label="Menu" inert="">/);
});

test('sem preço confirmado, nenhum valor em reais vai para a tela', { skip: precos.confirmados }, () => {
  for (const arquivo of arquivos.filter((a) => a.endsWith('.html'))) {
    const texto = ler(arquivo).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(texto, /R\$/, arquivo);
  }
  for (const arquivo of arquivos.filter((a) => /\.(html|js|txt)$/.test(a))) assert.doesNotMatch(ler(arquivo), /R\$\s*\d/, arquivo);
  for (const pagina of ['index.html', 'planos.html']) assert.ok(ler(pagina).includes('Valores em estudo'), pagina);
});
