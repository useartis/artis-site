'use client';

import { useEffect } from 'react';
import { iniciarPagina } from '../lib/pagina.ts';

export function Movimento() {
  useEffect(() => iniciarPagina(), []);
  return null;
}
