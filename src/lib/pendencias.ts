import type { Dado, Site } from '../config/site.ts';

export function texto(dado: Dado): string {
  return dado.estado === 'preenchido' ? dado.valor : `[${dado.rotulo}]`;
}

export function pendencias(site: Site): string[] {
  return [site.responsavel, site.email, site.publicadoEm]
    .filter((dado) => dado.estado === 'pendente')
    .map((dado) => dado.rotulo);
}

// Texto do Jurídico com [CONFIRMAR] não vai para a produção.
export function exigirTextos(textos: Readonly<Record<string, string>>, previa: boolean): void {
  const abertos = Object.keys(textos).filter((arquivo) => textos[arquivo]?.includes('[CONFIRMAR'));
  if (previa || abertos.length === 0) return;
  throw new Error(
    `A versão de produção não pode ser gerada: há [CONFIRMAR] em ${abertos.join(', ')}. ` +
      'Resolva com o Arthur e o Jurídico, ou use "npm run build:local" para ver no computador.',
  );
}

// Preço sem confirmação não sai, nem na prévia, esteja onde estiver.
export function exigirSemPreco(arquivo: string, conteudo: string, confirmados: boolean): void {
  if (confirmados || !/R\$(\s|&nbsp;)*\d/.test(conteudo)) return;
  throw new Error(`${arquivo} tem preço em reais, mas precos.confirmados é false (src/config/planos.ts).`);
}

export function exigirDados(site: Site, versaoLocal: boolean): void {
  const faltam = pendencias(site);
  if (versaoLocal || faltam.length === 0) return;
  throw new Error(
    `A versão de produção não pode ser gerada: falta ${faltam.join(', ')} em src/config/site.ts. ` +
      'Para ver no computador, use "npm run build:local".',
  );
}
