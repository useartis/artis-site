'use client';

import { useEffect } from 'react';
import { iniciarHome } from '../../lib/home.ts';

export function Movimento() {
  useEffect(() => iniciarHome(), []);
  return null;
}
