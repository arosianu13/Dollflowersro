import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const CATEGORII = [
  'brose',
  'cercei',
  'coliere',
  'brelocuri',
  'papusi-personalizate',
  'coronite-pentru-usa',
  'decoratiuni-craciun',
] as const;

const produse = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produse' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    categories: z.array(z.enum(CATEGORII)).min(1),
    cover: z.string(),
    excerpt: z.string().optional(),
    metaTitle: z.string().optional(),
  }),
});

const ateliere = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ateliere' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    cover: z.string(),
    excerpt: z.string().optional(),
    metaTitle: z.string().optional(),
  }),
});

// Sesiuni programate, afișate pe homepage la „Următoarele ateliere”.
// Cele cu data în trecut sau cu vizibil: false se ascund automat.
const sesiuni = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sesiuni' }),
  schema: z.object({
    titlu: z.string(),
    descriere: z.string().optional(),
    data: z.coerce.date(),
    locatie: z.string(),
    interval: z.string(),
    vizibil: z.boolean().default(true),
  }),
});

const pagini = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pagini' }),
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = { produse, ateliere, sesiuni, pagini };
