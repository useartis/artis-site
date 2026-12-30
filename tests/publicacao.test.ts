import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PHASE_PRODUCTION_SERVER } from 'next/constants.js';
import configurar from '../next.config.ts';
import { paginas } from '../src/config/links.ts';
import { filtrar, grupos } from '../src/lib/documentacao.ts';

test('fora da prévia local, o Next não lê as páginas que ainda não foram liberadas', () => {
  delete process.env.SITE_LOCAL;
  const config = configurar(PHASE_PRODUCTION_SERVER);
  assert.deepEqual(config.pageExtensions, ['tsx', 'ts']);
  assert.equal(config.env?.SITE_PREVIA, '');
});

test('só um assunto da documentação tem página', () => {
  const assuntos = grupos.flatMap((g) => g.assuntos);
  assert.equal(assuntos.length, 9);
  assert.deepEqual(assuntos.filter((a) => a.pagina).map((a) => a.titulo), ['Use a Artis na sua IA']);
});

test('a busca ignora acento e maiúscula, e pode não achar nada', () => {
  assert.deepEqual(filtrar('  INTEGRACOES ').flatMap((g) => g.assuntos.map((a) => a.titulo)), ['Integrações']);
  assert.deepEqual(filtrar('boleto'), []);
});

test('sem a prévia local, o menu não aponta para o Blog, que fica fora do build', () => {
  assert.ok(!paginas.some((p) => p.id === 'blog'));
});
