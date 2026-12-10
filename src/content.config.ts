import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.url() });

// French is the reference version: it holds every language-independent field.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects/fr' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string(),
      role: z.string().optional(),
      context: z.enum(['personal', 'professional', 'freelance', 'open-source']).default('personal'),
      start: z.coerce.date(),
      end: z.coerce.date().optional(),
      stack: z.array(z.string()).default([]),
      visibility: z.enum(['public', 'private']),
      // "owner/name" of a public repository; its stats are fetched at build time.
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
      links: z.array(link).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    })
    .refine((p) => p.visibility === 'public' || p.repo === undefined, {
      message: 'A private project must not declare a repo: its name would be published.',
      path: ['repo'],
    }),
});

// Other languages only translate the text, in `<lang>/<same file name as French>.md`.
const translations = defineCollection({
  loader: glob({ pattern: ['*/*.md', '!fr/*.md'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string().optional(),
    links: z.array(link).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, translations };
