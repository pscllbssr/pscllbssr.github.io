import { SITE, AUTHOR, absoluteUrl } from '../data/site';
import { getSortedPosts, postPath, escapeXml } from '../lib/posts';

export async function GET() {
  const posts = await getSortedPosts();
  const items = posts
    .map((post) => {
      const link = absoluteUrl(postPath(post));
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <dc:creator>${escapeXml(AUTHOR.name)}</dc:creator>
${(post.data.tags ?? []).map((t) => `      <category>${escapeXml(t)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(SITE.blogTitle)}</title>
    <link>${absoluteUrl('/blog/')}</link>
    <description>${escapeXml(SITE.blogDescription)}</description>
    <language>${SITE.lang}</language>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
