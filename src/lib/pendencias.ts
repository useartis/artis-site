import type { Dado, Site } from '../config/site.ts';

export function texto(dado: Dado): string {
  return dado.estado === 'preenchido' ? dado.valor : `[${dado.rotulo}]`;
}

export function pendencias(site: Site, precosConfirmados: boolean): string[] {
  const faltam = [site.responsavel, site.email, site.publicadoEm]
    .filter((dado) => dado.estado === 'pendente')
    .map((dado) => dado.rotulo);
  return precosConfirmados ? faltam : [...faltam, 'a confirmação dos preços (src/config/planos.ts)'];
}

export function exigirDados(site: Site, precosConfirmados: boolean, versaoLocal: boolean): void {
  const faltam = pendencias(site, precosConfirmados);
  if (versaoLocal || faltam.length === 0) return;
  throw new Error(
    `A versão de produção não pode ser gerada: falta ${faltam.join(', ')}. ` +
      'Para ver no computador, use "npm run build:local".',
  );
}
