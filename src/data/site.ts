/**
 * FİRMA BİLGİLERİ: tek değişiklik noktası.
 * null bırakılan alanlar sitede "eklenecek" yer tutucusu olarak görünür;
 * doldurulduğunda kendiliğinden tıklanabilir bağlantıya dönüşür.
 */
type Iletisim = {
  telefon: string | null;
  whatsapp: string | null;
  eposta: string | null;
  adres: string | null;
  calismaSaatleri: string | null;
  haritaUrl: string | null;
};

const iletisim: Iletisim = {
  telefon: null, // örn. '+90 ...'
  whatsapp: null, // yalnızca rakam, ülke koduyla: '90...'
  eposta: null,
  adres: null,
  calismaSaatleri: null,
  haritaUrl: null, // Google Haritalar paylaşım bağlantısı
};

const sosyal: { ad: string; url: string | null }[] = [
  { ad: 'Instagram', url: null },
  { ad: 'Facebook', url: null },
  { ad: 'Pinterest', url: null },
];

export const site = {
  ad: 'Ekin Mobilya',
  slogan: 'Doğanın izinde, ustalığın dokunuşuyla.',
  aciklama:
    'Ekin Mobilya; Ankara\'da ev, iş yeri ve ofisler için özel ölçü mobilya, gömme dolap, mutfak dolabı ve ahşap uygulamaları tasarlar ve üretir. Mobilya yenileme ve piyano revizyonu da yapar.',
  /** Yayın adresi (örn. 'https://...'). Kanonik adres ve paylaşım görseli için gereklidir. */
  url: '' as string,
  /** Form gönderim adresi. null iken form açıkça demo bildirimi gösterir, hiçbir yere veri yollamaz. */
  formAdresi: null as string | null,
  iletisim,
  sosyal,
};

export const menu = [
  { ad: 'Ana Sayfa', href: '/' },
  { ad: 'Hakkımızda', href: '/hakkimizda/' },
  { ad: 'Hizmetlerimiz', href: '/hizmetlerimiz/' },
  { ad: 'Projelerimiz', href: '/projelerimiz/' },
  { ad: 'İletişim', href: '/iletisim/' },
];
