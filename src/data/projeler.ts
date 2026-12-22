import { gorseller, type Gorsel } from './gorseller';

/**
 * PROJELER
 * `demo: true` olan kayıtlar sitede "Demo çalışma" etiketiyle gösterilir.
 * Gerçek proje eklerken `demo: false` yapın; etiketler ve uyarılar kendiliğinden kalkar.
 */
export type Proje = {
  slug: string;
  ad: string;
  kategori: string;
  hizmet: string; // hizmetler.ts içindeki slug
  demo: boolean;
  ozet: string;
  metin: string[];
  bilgiler: { ad: string; deger: string }[];
  kapak: Gorsel;
  galeri: Gorsel[];
};

export const projeler: Proje[] = [
  {
    slug: 'ceviz-mutfak',
    ad: 'Ceviz Tonlarında Mutfak',
    kategori: 'Mutfak',
    hizmet: 'mutfak-ve-ic-mekan',
    demo: true,
    ozet: 'Buzdolabını da içine alan tek bir ahşap duvar ve önünde günün toplandığı bir ada.',
    metin: [
      'Boydan boya uzanan dolap duvarı, cihazları ve depolamayı tek bir yüzeyde topluyor. Kapakların dikey damarı tavan eğimini dengelerken kulpsuz çizgiler sade kalıyor.',
      'Beyaz tezgâhın iki yanından inen ada, ahşap taburelerle birlikte hem hazırlık alanı hem de günlük sofra olarak düşünülmüş.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Dolap duvarı ve ada' },
      { ad: 'Görünüm', deger: 'Ceviz tonu, beyaz tezgâh' },
    ],
    kapak: gorseller.cevizMutfak,
    galeri: [gorseller.cevizKapaklar, gorseller.cevizTabure],
  },
  {
    slug: 'hasir-kapakli-gardirop',
    ad: 'Hasır Kapaklı Gardırop',
    kategori: 'Dolap ve Depolama',
    hizmet: 'ozel-dolap-ve-depolama',
    demo: true,
    ozet: 'Ahşap çerçeve içinde hasır örgü; büyük bir hacmi hafifleten bir yüzey.',
    metin: [
      'Hasır örgü kapaklar, üç kapılı bir gardırobun ağırlığını kırıyor ve içerideki havanın dolaşmasına izin veriyor.',
      'Yerden yükselen kısa ayaklar parçayı duvardan bağımsız bir mobilya gibi gösteriyor. Yuvarlak kulplar ise tek vurgu olarak bırakılmış.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Serbest duran gardırop' },
      { ad: 'Görünüm', deger: 'Ahşap çerçeve, hasır örgü' },
    ],
    kapak: gorseller.hasirGardirop,
    galeri: [gorseller.hasirKapak],
  },
  {
    slug: 'acik-tonlu-konsol',
    ad: 'Açık Tonlu Konsol',
    kategori: 'Özel Mobilya',
    hizmet: 'ozel-tasarim-mobilyalar',
    demo: true,
    ozet: 'Kapalı bölmelerle açık gözleri aynı gövdede buluşturan ince bir konsol.',
    metin: [
      'Farklı genişlikteki açık gözler kitap, dergi ve günlük objeler için; kapaklı bölümler ise göz önünde durması istenmeyen her şey için.',
      'Açık renk ahşap ve ince ayaklar, konsolun duvarla birlikte sakin bir arka plan oluşturmasını sağlıyor.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Konsol ve duvar rafları' },
      { ad: 'Görünüm', deger: 'Açık renk ahşap, koyu ayak' },
    ],
    kapak: gorseller.acikKonsol,
    galeri: [gorseller.konsolRaf],
  },
  {
    slug: 'gun-isiginda-mese-mutfak',
    ad: 'Gün Işığında Meşe Mutfak',
    kategori: 'Mutfak',
    hizmet: 'mutfak-ve-ic-mekan',
    demo: true,
    ozet: 'Pencerenin altında kesintisiz uzanan meşe çekmeceler, bahçeye bakan bir çalışma alanı.',
    metin: [
      'Üst dolaplar pencere duvarından çekilmiş; depolama, pencere altında uzanan geniş çekmecelere taşınmış. Böylece ışık mekânın tamamına yayılıyor.',
      'Meşe alınların damarı adadan ocak duvarına kadar aynı yönde akıyor. Alttan gelen yumuşak ışık dolapları zeminden hafifçe ayırıyor.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Mutfak dolapları ve ada' },
      { ad: 'Görünüm', deger: 'Doğal meşe, açık tezgâh' },
    ],
    kapak: gorseller.hero,
    galeri: [gorseller.meseKapaklar, gorseller.meseTezgah],
  },
  {
    slug: 'klasik-dolap',
    ad: 'Tornalı Ayaklı Klasik Dolap',
    kategori: 'Klasik İşçilik',
    hizmet: 'klasik-ahsap-isciligi',
    demo: true,
    ozet: 'Yivli köşeler, tornalı ayaklar ve akşam ışığında derinleşen bir ahşap tonu.',
    metin: [
      'Geleneksel formun gücü oranlarında: yivli köşe, kavisli alt kayıt ve tornalı ayak aynı dikey çizgide birbirini tamamlıyor.',
      'Metal kulplar ve koyu yüzey, parçanın yaşını saklamak yerine karakterinin parçası olarak öne çıkarıyor.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Klasik dolap' },
      { ad: 'Görünüm', deger: 'Sıcak koyu ahşap, metal kulp' },
    ],
    kapak: gorseller.klasikDolap,
    galeri: [gorseller.klasikKulp],
  },
  {
    slug: 'koyu-ada-mutfak',
    ad: 'Koyu Yüzeyli Mutfak Adası',
    kategori: 'Mutfak',
    hizmet: 'mutfak-ve-ic-mekan',
    demo: true,
    ozet: 'Açık renk duvarların ortasında tek bir koyu hacim; ışığı süzen jaluzilerle dengelenmiş.',
    metin: [
      'Mekânın geri kalanı açık ve sakin tutulduğunda koyu bir ada ağırlık değil, odak noktası oluyor.',
      'Tezgâhın altındaki gölge boşluğu hem çekmecelerin açılmasını sağlıyor hem de üst yüzeyi gövdeden ayırıyor.',
    ],
    bilgiler: [
      { ad: 'Kapsam', deger: 'Mutfak adası' },
      { ad: 'Görünüm', deger: 'Koyu mat yüzey, koyu tezgâh' },
    ],
    kapak: gorseller.koyuAda,
    galeri: [gorseller.koyuAdaYakin],
  },
];
