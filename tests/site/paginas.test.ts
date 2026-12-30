import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../../out/', import.meta.url));
const ler = (arquivo: string) => readFileSync(out + arquivo, 'utf8');

test('o texto de Como funciona está no HTML, sem depender da animação', () => {
  const html = ler('como-funciona.html');
  for (const frase of ['Você diz o que é melhor para cada cliente.', 'Cobre só quem falta.', 'Cada resposta vira um registro.']) {
    assert.ok(html.includes(frase), frase);
  }
});

test('assunto sem texto aparece como "Em breve", sem link', () => {
  const html = ler('documentacao.html');
  assert.equal(html.split('<em>Em breve</em>').length - 1, existsSync(out + 'documentacao/use-na-sua-ia.html') ? 8 : 9);
});

test('o vídeo que ainda não existe só aparece na prévia local', () => {
  assert.equal(ler('como-funciona.html').includes('18 segundos.'), existsSync(out + 'blog.html'));
});

test('o menu só aponta para o Blog quando ele está no build', () => {
  assert.equal(ler('como-funciona.html').includes('href="/blog"'), existsSync(out + 'blog.html'));
});
