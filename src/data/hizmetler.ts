import { gorseller, type Gorsel } from './gorseller';

export type Hizmet = {
  slug: string;
  ad: string;
  ozet: string;
  giris: string;
  metin: string[];
  ornekler: string[];
  dusunulenler: { baslik: string; metin: string }[];
  gorsel: Gorsel;
  detay: Gorsel;
};

export const hizmetler: Hizmet[] = [
  {
    slug: 'ozel-tasarim-mobilyalar',
    ad: 'Özel Tasarım Mobilyalar',
    ozet: 'Ölçüsü, malzemesi ve kullanımı size göre belirlenen; odaya sonradan eklenmiş gibi durmayan mobilyalar.',
    giris: 'Standart ölçülerin çözemediği yerde, mobilyayı mekâna göre çiziyoruz.',
    metin: [
      'Bir konsolun derinliği geçiş alanını daraltmamalı, bir masanın boyu kalabalık günlere de yetmeli. Bu yüzden işe katalogla değil, odanın ölçüsü ve sizin alışkanlıklarınızla başlarız.',
      'Ahşabın türü, damar yönü ve yüzey işlemi tasarımın bir parçasıdır. Seçenekleri numune üzerinden birlikte değerlendirir, kararı mekânın ışığını da düşünerek veririz.',
    ],
    ornekler: ['Konsol ve şifonyer', 'Yemek ve çalışma masası', 'TV ünitesi', 'Kitaplık', 'Yatak ve komodin'],
    dusunulenler: [
      { baslik: 'Oran', metin: 'Parçanın odadaki pencere, kapı ve diğer mobilyalarla ilişkisi.' },
      { baslik: 'Kullanım', metin: 'Neyin saklanacağı, kimin kullanacağı, ne sıklıkta açılıp kapanacağı.' },
      { baslik: 'Yüzey', metin: 'Dokunma hissi, bakım kolaylığı ve zamanla alacağı görünüm.' },
    ],
    gorsel: gorseller.acikKonsol,
    detay: gorseller.konsolRaf,
  },
  {
    slug: 'ozel-dolap-ve-depolama',
    ad: 'Özel Dolap ve Depolama Çözümleri',
    ozet: 'Eğimli tavan, dar niş, derin köşe. Alanı sonuna kadar kullanan, düzeni kolaylaştıran dolaplar.',
    giris: 'İyi bir dolap, içine ne koyacağınız bilinerek tasarlanır.',
    metin: [
      'Askı boyundan çekmece yüksekliğine kadar her bölmeyi gerçekten saklayacağınız eşyaya göre planlarız. Duvar eğriliklerini, süpürgelikleri ve kolonları yerinde ölçer, boşluk bırakmadan çözeriz.',
      'Kapalı yüzeyler geniş bir alan kapladığı için kapak bölünmeleri ve damar yönü mekânın karakterini belirler. Hizaları bu gözle kurarız.',
    ],
    ornekler: ['Gömme ve serbest gardırop', 'Giyinme alanı', 'Vestiyer ve giriş dolabı', 'Merdiven altı ve niş çözümleri', 'Çamaşır ve kiler dolabı'],
    dusunulenler: [
      { baslik: 'İç düzen', metin: 'Askı, raf ve çekmece oranlarının ihtiyaca göre dağılımı.' },
      { baslik: 'Hiza', metin: 'Kapak aralıklarının duvar, tavan ve komşu yüzeylerle uyumu.' },
      { baslik: 'Erişim', metin: 'Kapı açılım yönleri, geçiş payı ve üst bölmelere ulaşım.' },
    ],
    gorsel: gorseller.hasirGardirop,
    detay: gorseller.hasirKapak,
  },
  {
    slug: 'mutfak-ve-ic-mekan',
    ad: 'Mutfak ve İç Mekân Ahşap Uygulamaları',
    ozet: 'Mutfak dolaplarından duvar kaplamalarına, evin en çok yaşanan alanlarında bütünlüklü ahşap çözümler.',
    giris: 'Mutfağı bir dolap dizisi olarak değil, her gün çalışan bir mekân olarak ele alıyoruz.',
    metin: [
      'Hazırlık, pişirme ve servis arasındaki hareketi konuşarak başlarız. Tezgâh boyu, ada ölçüsü ve çekmece içleri bu akışa göre şekillenir.',
      'Aynı ahşap dilini duvar kaplaması, bölme veya oturma nişiyle komşu alanlara taşıdığımızda, mutfak evin geri kalanından kopmaz.',
    ],
    ornekler: ['Mutfak dolapları ve ada', 'Boy dolap ve kiler', 'Ahşap duvar kaplaması', 'Bölme ve seperatör', 'Oturma nişi ve bank'],
    dusunulenler: [
      { baslik: 'Akış', metin: 'Ocak, evye ve buzdolabı arasındaki günlük hareket.' },
      { baslik: 'Dayanım', metin: 'Neme, ısıya ve sık kullanıma uygun malzeme ve kenar bitişi.' },
      { baslik: 'Bütünlük', metin: 'Cihazların, tesisatın ve aydınlatmanın dolap düzenine katılması.' },
    ],
    gorsel: gorseller.cevizMutfak,
    detay: gorseller.cevizKapaklar,
  },
  {
    slug: 'renovasyon-ve-ahsap-yenileme',
    ad: 'Renovasyon ve Ahşap Yenileme',
    ozet: 'Hâlâ sağlam olan ahşabı atmak yerine onarmak, yüzeyini yenilemek ve bugünün ihtiyacına uyarlamak.',
    giris: 'Bazen en doğru mobilya, zaten sahip olduğunuz mobilyadır.',
    metin: [
      'Önce parçanın durumuna bakarız: iskelet sağlam mı, hangi bölüm onarılabilir, hangisinin değişmesi gerekir? Yenilemenin anlamlı olmadığı durumda bunu da açıkça söyleriz.',
      'Yüzey temizliği, zımpara ve yeniden koruma aşamalarında ahşabın kendi rengini ve yaşını silmeden ilerlemeye özen gösteririz.',
    ],
    ornekler: ['Masa ve sandalye yenileme', 'Dolap kapağı ve yüzey yenileme', 'Kapı ve ahşap doğrama bakımı', 'Mevcut mobilyayı yeni ölçüye uyarlama'],
    dusunulenler: [
      { baslik: 'Durum', metin: 'Birleşimlerin, kaplamanın ve taşıyıcı parçaların mevcut hâli.' },
      { baslik: 'Karakter', metin: 'Korunması gereken izler, renk ve formlar.' },
      { baslik: 'Koruma', metin: 'Kullanım yerine uygun yağ, cila veya boya seçimi.' },
    ],
    gorsel: gorseller.yuzeyBakimi,
    detay: gorseller.damar,
  },
  {
    slug: 'klasik-ahsap-isciligi',
    ad: 'Klasik ve Geleneksel Ahşap İşçiliği',
    ozet: 'Oyma, torna ve profil detaylarıyla geleneksel formlar; yerinde, ölçülü ve özenli.',
    giris: 'Geleneksel teknikler, doğru yerde kullanıldığında bugün de günceldir.',
    metin: [
      'Tornalı bir ayak, yivli bir köşe ya da oyma bir pano; klasik detaylar oranı doğru kurulduğunda sade bir mekâna da yakışır.',
      'Tasarım aşamasında profilleri ve motifleri çizim üzerinden netleştirir, işlenecek ahşabı bu detaya uygunluğuna göre seçeriz.',
    ],
    ornekler: ['Oyma pano ve kapak', 'Tornalı ayak ve dikme', 'Profilli çerçeve ve kapak', 'Klasik konsol, dolap ve vitrin'],
    dusunulenler: [
      { baslik: 'Profil', metin: 'Çıta, yiv ve kornişlerin parçanın boyutuna oranı.' },
      { baslik: 'Ahşap', metin: 'Oyma ve tornaya elverişli, damarı düzgün malzeme.' },
      { baslik: 'Ölçü', metin: 'Süslemenin mekânı yormadan nerede başlayıp nerede duracağı.' },
    ],
    gorsel: gorseller.oyma,
    detay: gorseller.klasikKulp,
  },
];
