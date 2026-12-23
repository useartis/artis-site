import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { site } from '../../src/config/site.ts';
import { arquivosDeFoto } from '../../src/lib/fotos.ts';
import { avisosDeHoje, linkWhatsApp, mensagem } from '../../src/lib/whatsapp.ts';

const out = fileURLToPath(new URL('../../out/', import.meta.url));
const arquivos = readdirSync(out, { recursive: true, encoding: 'utf8' });
const ler = (arquivo: string) => readFileSync(out + arquivo, 'utf8');

test('o site gerado tem só as fotos da versão escolhida', () => {
  const geradas = arquivos.filter((a) => a.startsWith('fotos/') && /\.\w+$/.test(a)).map((a) => a.slice(6));
  assert.deepEqual(geradas.sort(), arquivosDeFoto(site.fotos).sort());
});

test('o HTML já traz o link da primeira mensagem, sem JavaScript', () => {
  const link = linkWhatsApp(site.telefone, mensagem(avisosDeHoje[0], site.nome));
  assert.ok(ler('index.html').includes(`href="${link}"`));
});

test('/termos existe, o rodapé leva até ela e o aviso das fotos segue a versão', () => {
  assert.ok(ler('index.html').includes('href="/termos"'));
  assert.equal(ler('termos.html').includes('As pessoas nas fotos são ilustração'), site.fotos !== 'nenhuma');
});

test('nenhuma página carrega recurso de outro site', () => {
  for (const pagina of arquivos.filter((a) => /\.(html|css)$/.test(a))) {
    assert.doesNotMatch(ler(pagina), /(src|srcset)="(https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|<link[^>]+href="(https?:)?\/\//i, pagina);
  }
});

test('o nome antigo não aparece no que é publicado', () => {
  for (const arquivo of arquivos.filter((a) => /\.(html|js|css|svg|txt)$/.test(a))) {
    assert.doesNotMatch(ler(arquivo), /artha/i, arquivo);
  }
});

test('o menu fechado sai do teclado', () => {
  assert.match(ler('index.html'), /<div class="menu" data-aberto="false" inert="">/);
});
