export const avisosDeHoje = [
  { id: 'um-por-um', rotulo: 'WhatsApp, um por um', como: 'pelo WhatsApp, um por um' },
  { id: 'lista', rotulo: 'Lista de transmissão', como: 'por lista de transmissão' },
  { id: 'email', rotulo: 'E-mail', como: 'por e-mail' },
  { id: 'telefone', rotulo: 'Telefone', como: 'por telefone' },
] as const;

export type Aviso = (typeof avisosDeHoje)[number];

export function mensagem(aviso: Aviso, nome: string): string {
  return `Oi, Arthur! No meu escritório a gente avisa os clientes ${aviso.como}. Quero ver a ${nome}.`;
}

export function linkWhatsApp(telefone: string, textoDaMensagem: string): string {
  return `https://wa.me/${telefone}?text=${encodeURIComponent(textoDaMensagem)}`;
}
