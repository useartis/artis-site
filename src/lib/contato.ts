export const avisosDeHoje = ['WhatsApp, um por um', 'Lista de transmissão', 'E-mail', 'Telefone'] as const;

export type Aviso = (typeof avisosDeHoje)[number];

// os campos opcionais, na ordem em que entram no corpo do e-mail
export const campos = [
  { id: 'nome', rotulo: 'Seu nome', preenche: 'name', exemplo: 'Ana Ribeiro' },
  { id: 'escritorio', rotulo: 'Escritório', preenche: 'organization', exemplo: 'Contabilidade Modelo' },
  { id: 'empresas', rotulo: 'Quantas empresas', preenche: 'off', exemplo: '120' },
] as const;

export function mensagem(aviso: Aviso, preenchidos: readonly (readonly [rotulo: string, valor: string])[]): string {
  const extras = preenchidos.filter(([, valor]) => valor).map(([rotulo, valor]) => `${rotulo}: ${valor}`);
  return [`Hoje avisamos os clientes por: ${aviso}.`, ...extras].join('\n');
}

export function linkEmail(email: string, corpo: string): string {
  return `mailto:${email}?subject=${encodeURIComponent('Falar do meu escritório')}&body=${encodeURIComponent(corpo)}`;
}
