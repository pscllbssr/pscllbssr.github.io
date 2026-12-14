// Raw Markdown version of each post, for LLMs/agents (linked from llms.txt and <link rel="alternate">).
import type { APIContext } from 'astro';
import { AUTHOR, absoluteUrl } from '../../data/site';
import { getSortedPosts, postPath, type Post } from '../../lib/posts';

export async function getStaticPaths() {
  const posts = await getSortedPosts();
  return posts.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

export async function GET({ props }: APIContext) {
  const { post } = props as { post: Post };
  const d = post.data;
  // Make root-relative links/images absolute so the file stands alone.
  const body = post.body.replace(/\]\(\//g, `](${absoluteUrl('/')}`);
  const md = `# ${d.title}

> ${d.description}

- Autor: ${AUTHOR.name}, ${AUTHOR.jobTitle} (${AUTHOR.worksFor.name})
- Veröffentlicht: ${d.pubDate.toISOString().slice(0, 10)}${d.updatedDate ? `\n- Aktualisiert: ${d.updatedDate.toISOString().slice(0, 10)}` : ''}
- Original: ${absoluteUrl(postPath(post))}${d.relatedStory ? `\n- Zugehörige Recherche: [${d.relatedStory.title}](${d.relatedStory.url})` : ''}${d.tags?.length ? `\n- Themen: ${d.tags.join(', ')}` : ''}

${body.trim()}
`;
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
