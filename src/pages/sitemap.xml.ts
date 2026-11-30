import type { APIRoute } from 'astro';
import { PAGES } from '../utils/site';
import { blogEs } from '../content/blog.es';

// ponytail: sitemap armado de PAGES + posts del blog (los .html de public/blog); sin @astrojs/sitemap porque son ~14 URLs
export const GET: APIRoute = ({ site }) => {
  const paths = [...Object.values(PAGES).flatMap((p) => [p.es, p.en]), ...blogEs.posts.map((p) => p.href)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
