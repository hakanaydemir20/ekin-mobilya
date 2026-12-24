# Ekin Mobilya web sitesi

**Canlı önizleme:** <https://hakanaydemir20.github.io/ekin-mobilya/>

> Sitedeki proje ve fotoğraflar demo içeriktir; Ekin Mobilya'nın gerçek işleri değildir. Ayrıntı: [IMAGE-CREDITS.md](IMAGE-CREDITS.md)

Astro ile kurulmuş, statik HTML üreten kurumsal site.

## Çalıştırma

Node.js 22.12 veya üstü gerekir.

```bash
npm install
npm run dev
```

Site <http://localhost:4330> adresinde açılır. Yayın sürümü için `npm run build`; çıktı `dist/` klasörüdür ve herhangi bir statik barındırmaya yüklenebilir. 
### Yayın

`main` dalına her gönderimde `.github/workflows/yayin.yml` siteyi derleyip GitHub Pages'e yükler. Site alt klasörde (`/ekin-mobilya/`) de alan adı kökünde de çalışır; adres ve klasör derleme sırasında `SITE_URL` ve `BASE_PATH` ortam değişkenleriyle verilir.

Bu bilgisayarda sistem genelinde Node kurulu değildir; Claude'daki `ekin-mobilya` önizlemesi komşu `tel-orgu/.tools/node` kopyasını kullanır.

## Neyi nereden değiştiririm?

| Ne | Dosya |
|---|---|
| Telefon, WhatsApp, e-posta, adres, saatler, sosyal medya, alan adı | `src/data/site.ts` |
| Tüm fotoğraflar ve alt metinleri | `src/data/gorseller.ts` |
| Projeler | `src/data/projeler.ts` |
| Hizmetler | `src/data/hizmetler.ts` |
| Çalışma adımları | `src/components/Surec.astro` |
| Hakkımızda metni ve ilkeler | `src/pages/hakkimizda.astro` |
| Renk, yazı, boşluk, köşe değerleri | `src/styles/global.css` (`:root`) |
| Logo | `src/components/Logo.astro`, `public/favicon.svg` |

`null` bırakılan iletişim alanları sitede "Bilgi eklenecek" olarak görünür; doldurulunca bağlantıya dönüşür.

### Gerçek fotoğraf ekleme

1. Fotoğrafı `public/images/` altına koyun (ör. `public/images/projeler/salon.jpg`). En az 2000 piksel genişlik önerilir.
2. `src/data/gorseller.ts` içinde ilgili `src` ve `alt` değerini değiştirin.
3. `npm run dev` komutunu yeniden başlatın; küçük boyutlar kendiliğinden üretilir.

### Gerçek proje ekleme

`src/data/projeler.ts` içine kayıt ekleyin ve `demo: false` yapın. Demo etiketleri o proje için kalkar; hiç demo proje kalmayınca genel uyarılar da kaybolur. Ana sayfada listedeki ilk dört proje gösterilir.

### İletişim formu

Form şu an **demo modundadır**: hiçbir yere veri göndermez ve bunu kullanıcıya söyler. JSON kabul eden bir form servisinin adresini `src/data/site.ts` içindeki `formAdresi` alanına yazınca gerçek gönderim başlar. O aşamada KVKK aydınlatma metni de eklenmelidir.

## Yayından önce

- [ ] `src/data/site.ts` bilgilerini ve `url` alanını doldurun
- [ ] Demo fotoğraf ve projeleri gerçekleriyle değiştirin (kaynaklar: `IMAGE-CREDITS.md`)
- [ ] Hizmet ve Hakkımızda metinlerini firmayla doğrulayın; brifteki çerçeveye göre yazılmış taslaklardır
- [ ] Formu bağlayın, KVKK metnini ekleyin

## SEO ve yapay zekâ görünürlüğü

- Başlık ve açıklamalar "Ankara özel ölçü / özel yapım mobilya" odaklıdır; hizmete özel başlıklar `src/data/hizmetler.ts` içindeki `seoBaslik` / `seoAciklama` alanlarındadır.
- Her sayfada `FurnitureStore` (yerel işletme) yapısal verisi; ana sayfa ve hizmet sayfalarında `FAQPage` soru-cevapları (`src/data/sss.ts`, `hizmetler.ts` → `sss`).
- `sitemap.xml`, `robots.txt` (tüm botlara açık) ve yapay zekâ asistanları için `llms.txt` otomatik üretilir.
- En büyük etki için: gerçek adres/telefonu `site.ts`'e girin, Google İşletme Profili açın, siteyi Google Search Console'a ekleyip `sitemap.xml`'i gönderin.
