import { defineConfig } from 'astro/config';

// Blog e documentação. Sai em conteudo/dist e scripts/juntar.ts copia para out/, ao lado do Next.
export default defineConfig({
  outDir: './dist',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
