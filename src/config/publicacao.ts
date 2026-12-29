// Fora do build de produção até liberar; `npm run build:local` e `npm run dev` mostram tudo (ver next.config.ts).
const previa = process.env.SITE_PREVIA === '1';

export const liberado = {
  blog: previa,
  // Só depois de a conexão existir com login.
  ia: previa,
  // O vídeo de 18 segundos ainda não existe: só há o quadro parado.
  filme: previa,
};
