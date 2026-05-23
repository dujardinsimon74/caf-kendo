import { defineCollection, z } from 'astro:content';

const docs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    categoryLabel: z.string(),
    kanji: z.string().optional(),
    order: z.number().default(99),
    description: z.string().optional(),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { docs };
