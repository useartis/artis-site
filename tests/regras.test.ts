import assert from 'node:assert/strict';
import { test } from 'node:test';
import { planoPara, precos } from '../src/config/planos.ts';
import { site, type Site } from '../src/config/site.ts';
import { exigirDados, exigirSemPreco, exigirTextos } from '../src/lib/pendencias.ts';
import { avisosDeHoje, linkEmail, mensagem } from '../src/lib/contato.ts';

test('cada opção gera o seu e-mail pronto, só com o que a pessoa preencheu', () => {
  for (const aviso of avisosDeHoje) {
    const corpo = mensagem(aviso, [['Seu nome', 'Ana & Cia'], ['Escritório', ''], ['Quantas empresas', '120']]);
    assert.equal(corpo, `Hoje avisamos os clientes por: ${aviso}.\nSeu nome: Ana & Cia\nQuantas empresas: 120`);
    const link = new URL(linkEmail('contato@exemplo.com', corpo));
    assert.equal(link.protocol + link.pathname, 'mailto:contato@exemplo.com');
    assert.equal(link.searchParams.get('subject'), 'Falar do meu escritório');
    assert.equal(link.searchParams.get('body'), corpo);
  }
});

test('sem escolher uma opção, o e-mail ainda leva o que a pessoa preencheu', () => {
  assert.equal(mensagem(undefined, [['Seu nome', 'Ana'], ['Escritório', '']]), 'Seu nome: Ana');
  assert.equal(mensagem(undefined, [['Seu nome', '']]), 'Quero falar do meu escritório.');
});

test('a produção falha enquanto faltar dado do responsável', () => {
  const pendente = (rotulo: string) => ({ estado: 'pendente', rotulo }) as const;
  const incompleto: Site = { ...site, responsavel: pendente('responsável'), email: pendente('e-mail') };
  assert.throws(() => exigirDados(incompleto, false), /falta responsável, e-mail/);
  assert.doesNotThrow(() => exigirDados(incompleto, true));
  assert.doesNotThrow(() => exigirDados(site, false));
});

test('cada tamanho de carteira cai no plano certo', () => {
  const [menor, maior] = precos.planos;
  assert.equal(planoPara(menor.ate), menor);
  assert.equal(planoPara(menor.ate + 1), maior);
  assert.equal(planoPara(maior.ate + 1), undefined);
});

test('a produção falha com [CONFIRMAR] em texto legal, e a prévia continua saindo', () => {
  const textos = { 'termos.md': 'Prazo de 12 meses [CONFIRMAR: prazo].', 'privacidade.md': 'Sem pendência.' };
  assert.throws(() => exigirTextos(textos, false), /\[CONFIRMAR\] em termos\.md\./);
  assert.doesNotThrow(() => exigirTextos(textos, true));
  assert.doesNotThrow(() => exigirTextos({ 'privacidade.md': 'Sem pendência.' }, false));
});

test('preço em reais só sai depois de confirmado', () => {
  for (const preco of ['R$ 97', 'R$97', 'R$&nbsp;197']) {
    assert.throws(() => exigirSemPreco('planos.html', preco, false), /planos\.html tem preço/);
    assert.doesNotThrow(() => exigirSemPreco('planos.html', preco, true));
  }
  assert.doesNotThrow(() => exigirSemPreco('planos.html', 'Valores em estudo', false));
});
