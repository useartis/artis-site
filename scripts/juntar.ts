import { cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// o Next gera out/ e o Astro gera conteudo/dist: publicados juntos, na mesma pasta
const pasta = (caminho: string) => fileURLToPath(new URL(caminho, import.meta.url));
cpSync(pasta('../conteudo/dist'), pasta('../out'), { recursive: true });
