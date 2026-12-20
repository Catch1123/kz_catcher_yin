import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bilingual = {
  title_en: z.string(),
  title_zh: z.string(),
  summary_en: z.string(),
  summary_zh: z.string(),
};

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    ...bilingual,
    category_en: z.string(),
    category_zh: z.string(),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    ...bilingual,
    status_en: z.string(),
    status_zh: z.string(),
    category: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, projects };
