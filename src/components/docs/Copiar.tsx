'use client';

import { useState } from 'react';

export function Copiar({ texto, o, claro }: { texto: string; o: string; claro?: boolean }) {
  const [estado, setEstado] = useState<'parado' | 'copiado' | 'falhou'>('parado');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado('copiado');
    } catch {
      setEstado('falhou');
    }
    setTimeout(() => setEstado('parado'), 2500);
  }

  return (
    <button type="button" className={claro ? 'bt invertido copiar' : 'bt copiar'} onClick={copiar}>
      <span role="status">{estado === 'copiado' ? 'Copiado' : estado === 'falhou' ? 'Não copiou' : 'Copiar'}</span>
      <span className="so-leitor"> {o}</span>
    </button>
  );
}
