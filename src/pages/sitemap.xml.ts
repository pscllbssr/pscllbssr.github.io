import { absoluteUrl } from '../data/site';
import { getSortedPosts, postPath } from '../lib/posts';

export async function GET() {
  const posts = await getSortedPosts();
  const latest = posts[0]?.data.updatedDate ?? posts[0]?.data.pubDate;
  const day = (d?: Date) => (d ? d.toISOString().slice(0, 10) : undefined);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: absoluteUrl('/'), lastmod: day(latest) },
    { loc: absoluteUrl('/blog/'), lastmod: day(latest) },
    ...posts.map((p) => ({
      loc: absoluteUrl(postPath(p)),
      lastmod: day(p.data.updatedDate ?? p.data.pubDate),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
