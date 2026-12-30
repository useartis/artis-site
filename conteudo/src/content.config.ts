import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { capas } from '../../src/config/midia.ts';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    assunto: z.string(),
    data: z.iso.date().refine((d) => d <= new Date().toISOString().slice(0, 10), 'a data de um artigo não pode estar no futuro'),
    resumo: z.string(),
    capa: z.enum(Object.keys(capas) as [keyof typeof capas]),
    // na página do blog: 1 e 3 são os lados, 2 é a matéria grande do centro
    coluna: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    ordem: z.number(),
  }),
});

const documentacao = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/documentacao' }),
  schema: z.object({ titulo: z.string(), ordem: z.number() }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ titulo: z.string(), atualizado: z.string() }),
});

export const collections = { blog, documentacao, legal };
