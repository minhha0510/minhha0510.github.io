import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Plain-language articles on the research. One Markdown file per article in src/writing/ (not src/content/: .gitignore ignores any folder named content).
const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/writing' }),
  schema: z.object({
    title: z.string(),
    // Optional short title for the title tag and link previews; the H1 stays `title`.
    seoTitle: z.string().max(65).optional(),
    description: z.string().max(220),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.string(),
    order: z.number(),
    answer: z.string(),
    paper: z.object({
      citation: z.string(),
      doi: z.string().optional(),
      pmid: z.string().optional(),
      url: z.string().optional(),
    }).optional(),
    replaces: z.string().optional(),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { writing };
