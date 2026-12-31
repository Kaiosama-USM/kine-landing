import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    version: z.number().int().positive(),
    actualizado: z.coerce.date(),
    // Mientras sea falso, la página avisa que no rige y pide a los buscadores que no la muestren.
    vigente: z.boolean(),
  }),
});

export const collections = { legal };
