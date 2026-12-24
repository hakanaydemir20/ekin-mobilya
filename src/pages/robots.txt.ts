import type { APIRoute } from 'astro';
import { yol } from '../yol';

// Arama motorları ve yapay zekâ tarayıcıları dahil tüm botlara açık.
export const GET: APIRoute = ({ site }) => {
  const harita = site ? new URL(yol('/sitemap.xml'), site).href : yol('/sitemap.xml');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${harita}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
