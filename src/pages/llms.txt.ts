import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { hizmetler } from '../data/hizmetler';
import { anaSss } from '../data/sss';
import { yol } from '../yol';

/** Yapay zekâ asistanları için sitenin özet haritası (llmstxt.org biçimi). */
export const GET: APIRoute = ({ site: kok }) => {
  const a = (p: string) => (kok ? new URL(yol(p), kok).href : yol(p));
  const metin = `# ${site.ad}

> ${site.aciklama}

${site.ad}, Ankara'da çalışan bir özel ölçü / özel yapım mobilya atölyesidir. Ev, iş yeri ve ofis için mobilyayı mekânın ölçüsüne göre tasarlar, atölyede üretir ve monte eder.

## Hizmetler

${hizmetler.map((h) => `- [${h.seoBaslik ?? h.ad}](${a(`/hizmetlerimiz/${h.slug}/`)}): ${h.ozet}`).join('\n')}

## Sık sorulan sorular

${anaSss.map((s) => `### ${s.soru}\n${s.cevap}`).join('\n\n')}

## Sayfalar

- [Ana sayfa](${a('/')})
- [Hakkımızda](${a('/hakkimizda/')})
- [Projelerimiz](${a('/projelerimiz/')}): sitedeki proje görselleri şimdilik demo içeriktir.
- [İletişim](${a('/iletisim/')})
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
