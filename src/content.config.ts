import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Practice-area pages: one Markdown file each in src/content/practice/.
// The filename becomes the URL, e.g. intellectual-property.md -> /intellectual-property/
const practice = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/practice' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string(),
      description: z.string(),
      numeral: z.string(),
      lede: z.string(),
      image: image(),
      imageAlt: z.string(),
      order: z.number(),
    }),
});

export const collections = { practice };
