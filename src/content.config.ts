import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsSchema } from '@astrojs/starlight/schema';
import { zhEnabled } from './data/flags.mjs';

export const collections = {
  docs: defineCollection({
    loader: glob({ pattern: ['**/[^_]*.{md,mdx}', ...(zhEnabled ? [] : ['!zh/**'])], base: './src/content/docs' }),
    schema: docsSchema({
      extend: z.object({
        source_code_link: z.string().url().optional(),
      }),
    }),
  }),
  articles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        authors: z.array(z.string()).default([]),
        cover: image().optional(),
        coverAlt: z.string().default(''),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      }),
  }),
};
