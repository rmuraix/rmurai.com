import { glob } from 'astro/loaders';
import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.yaml' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    year: z.number().int(),
    doi: z.string().optional(),
    abstract: z.string().optional(),
    url: z.url(),
    pdfUrl: z.url().optional(),
    /** Listed on the top page; the rest are left to Google Scholar. */
    featured: z.boolean().default(false),
  }),
});

const awards = defineCollection({
  loader: glob({ base: './src/content/awards', pattern: '**/*.yaml' }),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    year: z.number().int(),
    /** The awarded paper, when it is listed under publications. */
    publication: reference('publications').optional(),
    /** The awarded paper's title, when it is not listed under publications. */
    paperTitle: z.string().optional(),
    /** Announcement or proceedings page, when one exists. */
    url: z.url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.yaml' }),
  schema: z.object({
    title: z.string(),
    /** What was built, e.g. "dataset". */
    kind: z.string(),
    description: z.string(),
    url: z.url(),
  }),
});

export const collections = { publications, awards, projects };
