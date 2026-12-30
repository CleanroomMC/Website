import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { zhEnabled } from './data/flags.mjs';
import { contributors, findContributor } from './data/contributors';

const articleAuthor = z.union([
  z.string().refine((name) => Boolean(findContributor(name)), {
    error: (issue) =>
      `"${issue.input}" is not in src/data/contributors.ts. Known names: ${contributors.map((c) => c.name).join(', ')}. For a guest, use { name: ..., url: ... } instead.`,
  }),
  z.object({ name: z.string(), url: z.url().optional(), avatar: z.url().optional() }),
]);

export const collections = {
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  docs: defineCollection({
    loader: glob({ pattern: ['**/[^_]*.{md,mdx}', ...(zhEnabled ? [] : ['!zh/**'])], base: './src/content/docs' }),
    schema: docsSchema({
      extend: z.object({
        source_code_link: z.string().url().optional(),
        seoTitle: z.string().optional(),
      }),
    }),
  }),
  articles: defineCollection({
    loader: glob({ pattern: ['**/[^_]*.{md,mdx}', '!**/_*/**'], base: './src/content/articles' }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        authors: z.array(articleAuthor).default([]),
        cover: image().optional(),
        coverAlt: z.string().default(''),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      }),
  }),
};
