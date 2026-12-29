import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fontesProntas } from '../src/lib/medida.ts';

test('fonte que não carrega não segura o palco, e a reserva do sistema não é pedida', async () => {
  const pedidas: string[] = [];
  Object.assign(globalThis, {
    getComputedStyle: () => ({ getPropertyValue: () => '"besley", "besley Fallback"' }),
    document: {
      documentElement: {},
      fonts: { load: (fonte: string) => (pedidas.push(fonte), Promise.reject(new Error('NetworkError'))) },
    },
  });
  await assert.doesNotReject(fontesProntas());
  assert.deepEqual(pedidas, ['500 100px "besley"', '600 100px "besley"']);
});
