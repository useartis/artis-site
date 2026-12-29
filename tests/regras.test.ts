import assert from 'node:assert/strict';
import { test } from 'node:test';
import { planoPara, precos } from '../src/config/planos.ts';
import { site, type Site } from '../src/config/site.ts';
import { exigirDados } from '../src/lib/pendencias.ts';
import { curva, roteiro } from '../src/lib/rolagem.ts';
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
  assert.throws(() => exigirDados(incompleto, true, false), /falta responsável, e-mail/);
  assert.doesNotThrow(() => exigirDados(incompleto, true, true));
  assert.doesNotThrow(() => exigirDados(site, true, false));
});

test('a produção falha enquanto os preços não forem confirmados', () => {
  assert.throws(() => exigirDados(site, false, false), /confirmação dos preços/);
  assert.doesNotThrow(() => exigirDados(site, false, true));
  if (!precos.confirmados) assert.throws(() => exigirDados(site, precos.confirmados, false));
});

test('cada tamanho de carteira cai no plano certo', () => {
  const [menor, maior] = precos.planos;
  assert.equal(planoPara(menor.ate), menor);
  assert.equal(planoPara(menor.ate + 1), maior);
  assert.equal(planoPara(maior.ate + 1), undefined);
});

test('a curva vai de 0 a 1, sem voltar', () => {
  assert.equal(curva(-1), 0);
  assert.equal(curva(2), 1);
  let antes = 0;
  for (let x = 0; x <= 1; x += 0.05) {
    assert.ok(curva(x) >= antes);
    antes = curva(x);
  }
});

test('o roteiro segura cada cena e depois passa para a próxima', () => {
  const r = roteiro([0.2, 0.4, 0], [1, 2]);
  assert.equal(r.total.toFixed(2), '3.60');
  assert.equal(r.cena(0), 1);
  assert.equal(r.cena(0.2), 1);
  assert.equal(r.cena(0.7), 1.5);
  assert.equal(r.cena(1.5), 2);
  assert.equal(r.cena(2.6), 2.5);
  assert.equal(r.cena(99), 3);
});
