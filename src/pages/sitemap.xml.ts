import { GUIDES, GUIDES_UPDATED, SITE_URL } from '../data/guides';

const STATIC = [
  { path: '/', priority: '1.0' },
  { path: '/practices/', priority: '0.9' },
  { path: '/vendors/', priority: '0.9' },
  { path: '/guides/', priority: '0.9' },
  { path: '/about/', priority: '0.7' },
];

export function GET() {
  const urls = [
    ...STATIC.map((s) => ({ loc: `${SITE_URL}${s.path}`, priority: s.priority })),
    ...GUIDES.map((g) => ({ loc: `${SITE_URL}/guides/${g.slug}/`, priority: '0.8' })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${GUIDES_UPDATED}</lastmod><priority>${u.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
