import { defineConfig } from 'astro/config';

// Blog e documentação. Sai em conteudo/dist e scripts/juntar.ts copia para out/, ao lado do Next.
export default defineConfig({
  outDir: './dist',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  // os componentes de src/components são os mesmos do Next
  vite: { oxc: { jsx: { runtime: 'automatic' } } },
});
