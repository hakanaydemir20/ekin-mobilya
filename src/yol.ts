/** Site bir alt klasörde yayınlanırsa (ör. GitHub Pages) iç bağlantılara o klasörü ekler. */
const kok = import.meta.env.BASE_URL.replace(/\/$/, '');
export const yol = (p: string) => (p.startsWith('/') ? kok + p : p);
/** Adres çubuğundaki yolu, alt klasör olmadan döndürür. */
export const icYol = (p: string) => (kok && p.startsWith(kok) ? p.slice(kok.length) || '/' : p);
