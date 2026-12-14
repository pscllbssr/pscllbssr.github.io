import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('Pascal Albisser'),
    tags: z.array(z.string()).optional(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    // Published story this post is the making-of for (E-E-A-T: links method to result)
    relatedStory: z
      .object({ title: z.string(), url: z.string().url() })
      .optional(),
    contactBox: z.boolean().default(true),
  }),
});

export const collections = {
  blog: blogCollection,
};
