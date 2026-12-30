export const avisosDeHoje = ['WhatsApp, um por um', 'Telefone', 'Lista de transmissão', 'E-mail'] as const;

export type Aviso = (typeof avisosDeHoje)[number];

// os campos opcionais, na ordem em que entram no corpo do e-mail
export const campos = [
  { id: 'nome', rotulo: 'Seu nome', preenche: 'name' },
  { id: 'escritorio', rotulo: 'Escritório', preenche: 'organization' },
  { id: 'empresas', rotulo: 'Quantas empresas', preenche: 'off' },
] as const;

// Tudo é opcional: sem nada preenchido, a mensagem ainda faz sentido.
export function mensagem(
  aviso: Aviso | undefined,
  preenchidos: readonly (readonly [rotulo: string, valor: string])[],
): string {
  const extras = preenchidos.filter(([, valor]) => valor).map(([rotulo, valor]) => `${rotulo}: ${valor}`);
  const linhas = aviso ? [`Hoje avisamos os clientes por: ${aviso}.`, ...extras] : extras;
  return linhas.join('\n') || 'Quero falar do meu escritório.';
}

export function linkEmail(email: string, corpo: string): string {
  return `mailto:${email}?subject=${encodeURIComponent('Falar do meu escritório')}&body=${encodeURIComponent(corpo)}`;
}
