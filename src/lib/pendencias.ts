import type { Dado, Site } from '../config/site.ts';

export function texto(dado: Dado): string {
  return dado.estado === 'preenchido' ? dado.valor : `[${dado.rotulo}]`;
}

export function pendencias(site: Site): string[] {
  return [site.responsavel, site.email, site.publicadoEm]
    .filter((dado) => dado.estado === 'pendente')
    .map((dado) => dado.rotulo);
}

export function exigirDados(site: Site, versaoLocal: boolean): void {
  const faltam = pendencias(site);
  if (versaoLocal || faltam.length === 0) return;
  throw new Error(
    `A versão de produção não pode ser gerada: falta ${faltam.join(', ')} em src/config/site.ts. ` +
      'Para ver no computador, use "npm run build:local".',
  );
}
