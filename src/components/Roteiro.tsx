'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { gsap, menosMovimento } from '../lib/gsap.ts';
import { roteiros } from '../lib/roteiros.ts';

type Props = { nome: keyof typeof roteiros; className?: string; children: ReactNode };

// O HTML já traz o estado final. Sem JavaScript, ou com menos movimento, ele fica como está.
export function Roteiro({ nome, className, children }: Props) {
  const raiz = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const alvo = raiz.current;
    if (!alvo) return;
    alvo.dataset.pronto = '';
    if (menosMovimento()) return;
    const contexto = gsap.context(() => roteiros[nome](gsap.utils.selector(alvo), alvo), alvo);
    return () => contexto.revert();
  }, [nome]);

  return (
    <div ref={raiz} className={className} data-roteiro={nome}>
      {children}
    </div>
  );
}
