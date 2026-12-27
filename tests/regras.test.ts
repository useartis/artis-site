import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { carteiraEstreita, carteiraLarga, cobranca } from '../src/config/fotos.ts';
import { site, type Site } from '../src/config/site.ts';
import { gradeEstreita, gradeLarga, lugares } from '../src/lib/carteira.ts';
import { faltam, totalDeClientes } from '../src/lib/cobranca.ts';
import { arquivosDeFoto, fotoDaPadaria } from '../src/lib/fotos.ts';
import { exigirDados } from '../src/lib/pendencias.ts';
import { avisosDeHoje, linkWhatsApp, mensagem } from '../src/lib/whatsapp.ts';

test('cada opção gera a sua mensagem de WhatsApp', () => {
  const textos = avisosDeHoje.map((aviso) => mensagem(aviso, 'Artis'));
  assert.deepEqual(textos, [
    'Oi, Arthur! No meu escritório a gente avisa os clientes pelo WhatsApp, um por um. Quero ver a Artis.',
    'Oi, Arthur! No meu escritório a gente avisa os clientes por lista de transmissão. Quero ver a Artis.',
    'Oi, Arthur! No meu escritório a gente avisa os clientes por e-mail. Quero ver a Artis.',
    'Oi, Arthur! No meu escritório a gente avisa os clientes por telefone. Quero ver a Artis.',
  ]);
  for (const texto of textos) {
    const link = new URL(linkWhatsApp(site.telefone, texto));
    assert.equal(link.origin + link.pathname, `https://wa.me/${site.telefone}`);
    assert.equal(link.searchParams.get('text'), texto);
  }
});

test('a produção falha enquanto faltar dado do responsável', () => {
  const pendente = (rotulo: string) => ({ estado: 'pendente', rotulo }) as const;
  const incompleto: Site = { ...site, responsavel: pendente('responsável'), email: pendente('e-mail') };
  assert.throws(() => exigirDados(incompleto, false), /falta responsável, e-mail/);
  assert.doesNotThrow(() => exigirDados(incompleto, true));
  assert.doesNotThrow(() => exigirDados(site, false));
});

test('a carteira mostra 119 clientes, um por lugar', () => {
  assert.equal(lugares(gradeLarga).length, carteiraLarga.length);
  assert.equal(lugares(gradeEstreita).length, carteiraEstreita.length);
  assert.equal(new Set(carteiraLarga).size, 119);
  assert.deepEqual([...carteiraLarga].sort(), [...carteiraEstreita].sort());
});

test('faltam 34 dos 120: 33 sorteados e a padaria', () => {
  assert.equal(totalDeClientes, 120);
  assert.equal(new Set(faltam).size + 1, 34);
  assert.equal(cobranca.length, faltam.length);
});

test('cada versão de fotos usa só o que mostra, e tudo existe', () => {
  const todas = arquivosDeFoto('todas');
  const semPadeiro = arquivosDeFoto('sem-padeiro');
  const nenhuma = arquivosDeFoto('nenhuma');
  assert.ok(todas.includes('pessoas/marcos.webp'));
  assert.ok(!semPadeiro.some((a) => a.includes('marcos') || a.startsWith('padeiro')));
  assert.equal(semPadeiro.filter((a) => a.startsWith('pessoas/')).length, 120);
  assert.ok(nenhuma.every((a) => a.startsWith('padaria-maos-')));
  assert.equal(fotoDaPadaria('sem-padeiro'), '/fotos/pessoas/padaria.webp');
  assert.equal(fotoDaPadaria('nenhuma'), null);
  for (const arquivo of [...todas, ...semPadeiro, ...nenhuma]) {
    assert.ok(existsSync(new URL(`../imagens/${arquivo}`, import.meta.url)), arquivo);
  }
});
