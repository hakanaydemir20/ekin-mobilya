/**
 * TÜM GÖRSELLER: tek değişiklik noktası.
 * Gerçek fotoğrafı public/images/ altına koyun, buradaki `src` ve `alt` değerini değiştirin.
 * `odak`: fotoğraf kırpıldığında hangi noktanın görünür kalacağı (CSS object-position).
 */
export type Gorsel = { src: string; alt: string; odak?: string };

const demo = (dosya: string, alt: string, odak?: string): Gorsel => ({
  src: `/images/demo/${dosya}.jpg`,
  alt,
  odak,
});

export const gorseller = {
  // Brifte belirtilen üç ana fotoğraf
  hero: demo('hero-natural-oak-kitchen', 'Geniş pencereli, gün ışığı alan mutfakta doğal meşe dolaplar', '50% 72%'),
  cevizMutfak: demo('project-walnut-kitchen', 'Ceviz görünümlü boydan dolaplar, beyaz tezgâhlı ada ve ahşap tabureler', '50% 60%'),
  koyuAda: demo('project-oak-interior', 'Jaluziden süzülen ışıkta koyu renk mutfak adası ve hardal sandalyeler', '60% 60%'),

  // Proje fotoğrafları
  hasirGardirop: demo('project-cane-wardrobe', 'Hasır örgü kapaklı, üç kapılı ahşap gardırop', '60% 45%'),
  acikKonsol: demo('project-light-sideboard', 'Açık renk ahşap konsol, açık raf gözleri ve kuru dallar', '50% 78%'),
  klasikDolap: demo('project-classic-cabinet', 'Tornalı ayağı ve yivli köşesiyle klasik ahşap dolap, akşam ışığında', '45% 75%'),

  // İşçilik ve uygulama
  yuzeyBakimi: demo('service-restoration', 'Ahşap yüzeye bezle yağ süren bir el', '50% 45%'),
  oyma: demo('service-carving', 'İskarpela ile ahşap yüzeye desen işleyen eller', '45% 50%'),
  olcuAlma: demo('craft-marking', 'Ahşap parça üzerine kurşun kalemle ölçü işaretleyen eller'),
  rende: demo('craft-plane', 'Talaşların arasında klasik el rendesi'),

  // Piyano revizyonu ve onarımı
  piyanoKlasik: demo('service-piano-upright', 'Oyma panolu, sütunlu klasik meşe duvar piyanosu', '50% 70%'),
  piyanoMekanizma: demo('detail-piano-action', 'Kapağı açılmış piyanonun keçeli çekiçleri ve ahşap mekanizması', '55% 50%'),

  // Yakın plan detaylar
  gommeKulp: demo('detail-edge-pull', 'Ahşap çekmece alnına açılmış gömme kulp ve belirgin damarlar'),
  birlesim: demo('detail-joint', 'Birbirine geçen masif ahşap parçaların birleşim noktası'),
  damar: demo('detail-grain', 'Doğal ahşap yüzeyde dikey damar dokusu'),
  cevizKapaklar: demo('detail-walnut-fronts', 'Yan yana hizalanmış, damarı dikey akan ceviz görünümlü kapaklar', '80% 30%'),
  cevizTabure: demo('detail-walnut-stools', 'Mutfak adasının önünde oval oturumlu dört ahşap tabure'),
  meseKapaklar: demo('detail-oak-drawers', 'Eşit aralıklı meşe çekmece alınları ve ince metal kulplar'),
  meseTezgah: demo('detail-oak-range', 'Ocak çevresinde hizalanan meşe çekmeceler ve açık renk tezgâh'),
  hasirKapak: demo('detail-cane-doors', 'Hasır örgü kapakların ahşap çerçevesi ve yuvarlak kulpları'),
  konsolRaf: demo('detail-sideboard-shelves', 'Konsolun kapaklı bölümleri ve açık raf gözleri'),
  klasikKulp: demo('detail-classic-handle', 'Klasik çekmecede metal kulp ve yivli köşe detayı'),
  koyuAdaYakin: demo('detail-dark-island', 'Koyu renk ada tezgâhı ve çekmece alınlarının yakın görünümü'),
} satisfies Record<string, Gorsel>;
