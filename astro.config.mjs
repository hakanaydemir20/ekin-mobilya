import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

// SITE_URL ve BASE_PATH, GitHub Pages yayınında iş akışı tarafından verilir.
// Kendi alan adınıza taşıyınca src/data/site.ts içindeki `url` alanını doldurmanız yeterli.
export default defineConfig({
  site: process.env.SITE_URL || site.url || undefined,
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
