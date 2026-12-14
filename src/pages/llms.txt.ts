// llms.txt (https://llmstxt.org): a compact, Markdown map of the site for LLMs and agents.
import { SITE, AUTHOR, absoluteUrl } from '../data/site';
import { getSortedPosts } from '../lib/posts';

export async function GET() {
  const posts = await getSortedPosts();
  const day = (d: Date) => d.toISOString().slice(0, 10);

  const body = `# ${AUTHOR.name}

> ${AUTHOR.jobTitle} bei ${AUTHOR.worksFor.name}. ${SITE.blogDescription}

${AUTHOR.bio}

Schwerpunkte: ${AUTHOR.knowsAbout.join(', ')}.

Sprache der Inhalte: Deutsch (de-CH). Jeder Blogbeitrag ist auch als reines Markdown abrufbar (Link unten).

## Blog

${posts
  .map(
    (p) =>
      `- [${p.data.title}](${absoluteUrl(`/blog/${p.slug}.md`)}) (${day(p.data.pubDate)}): ${p.data.description}`
  )
  .join('\n')}

## Über mich

- [Startseite mit Portfolio und Auszeichnungen](${absoluteUrl('/')})
- [LinkedIn](${AUTHOR.sameAs[0]})
- [RSS-Feed](${absoluteUrl('/rss.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
