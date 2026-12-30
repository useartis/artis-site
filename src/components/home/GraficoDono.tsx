// Um risco por cliente; em preto, quem falta. Números de exemplo (.gr2 e .gn em home.css).
const clientes = 119;
const faltam = 26;

export function GraficoDono() {
  return (
    <>
      <small>Prazo na sexta, 19/3</small>
      <h4>{clientes - faltam} de {clientes} responderam</h4>
      <div className="gr2" role="img" aria-label={`${clientes - faltam} de ${clientes} responderam, faltam ${faltam}`}>
        {Array.from({ length: clientes }, (_, i) => (
          <i key={i} className={i < faltam ? 'k' : undefined} style={{ ['--i' as string]: i }} />
        ))}
      </div>
      <small className="gn">Cada risco é um cliente. Em preto, os {faltam} que faltam.</small>
    </>
  );
}
