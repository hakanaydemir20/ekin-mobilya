import type { APIRoute } from 'astro';
import { hizmetler } from '../data/hizmetler';
import { projeler } from '../data/projeler';
import { yol } from '../yol';

export const GET: APIRoute = ({ site }) => {
  const yollar = ['/', '/hakkimizda/', '/hizmetlerimiz/', '/projelerimiz/', '/iletisim/',
    ...hizmetler.map((h) => `/hizmetlerimiz/${h.slug}/`),
    ...projeler.map((p) => `/projelerimiz/${p.slug}/`)];
  const adres = (p: string) => (site ? new URL(yol(p), site).href : yol(p));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${yollar.map((p) => `  <url><loc>${adres(p)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
