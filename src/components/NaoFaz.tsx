const fora = [
  ['Não calcula imposto', 'A conta e a escolha continuam com o contador.'],
  ['Não guarda nota fiscal', 'Documento fiscal fica no sistema que você já usa.'],
  ['Não manda mensagem sozinha', 'Ela abre a conversa. Quem envia é você.'],
  ['Não decide pelo cliente', 'Quem não respondeu continua sem resposta.'],
] as const;

export function NaoFaz() {
  return (
    <section className="sec g1">
      <div className="w">
        <h2 className="h2">O que a Artis não faz</h2>
        <div className="nf">
          {fora.map(([nao, porque]) => (
            <div key={nao}>
              <svg className="ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
                <path d="m4 4 8 8M12 4l-8 8" />
              </svg>
              <h3>{nao}</h3>
              <p>{porque}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
