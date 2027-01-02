/**
 * Tekno Satış ekran turunun (/tr ve /en/apps/teknosales/screens/) içeriği. Yalnız veri:
 * bölümler, sıraları ve her ekranın başlığı ile en çok iki kısa cümlesi.
 *
 * `id` aynı zamanda görüntünün adıdır: public/images/tanitim/<GORSEL_SURUMU>/<id>.webp
 * (720 px genişlik, durum ve gezinme çubukları kırpılmış, açık tema). Dosyası
 * olmayan ekran sayfada HİÇ görünmez (bkz. tanitim-gorsel.ts); yani bir ekranı
 * sayfaya almak için görüntüsünü koymak, çıkarmak için dosyayı silmek yeter.
 *
 * Görüntüler yalnız uydurma verili demo kurulumundan alınır. Cümleler ekranın
 * gerçekten yaptığını söyler; abartı, fiyat ve müşteri / firma adı yazılmaz.
 */

/**
 * `/images/*` bir hafta önbellekte kalır (public/_headers): yayından sonra
 * görüntü değişirse aynı adın üstüne yazmak yerine v2 klasörü açılır.
 */
export const GORSEL_SURUMU = "v1";

export type TanitimEkrani = { id: string; baslik: string; metin: string };
export type TanitimBolumu = { id: string; ad: string; ekranlar: TanitimEkrani[] };

/** Üstteki üçlüde duran ekranlar: ortadaki, soldaki, sağdaki. Eksik olan atlanır. */
export const KAPAK_EKRANLARI = ["ana-sayfa", "teklif-hazirla", "kar-zarar", "cari-karti"];

export const tanitimBolumleri: TanitimBolumu[] = [
  {
    id: "ozet",
    ad: "Günün özeti",
    ekranlar: [
      {
        id: "ana-sayfa",
        baslik: "Ana sayfa",
        metin: "Bu ayın satışı, tahsilatı ve bekleyen işler uygulamayı açınca karşınızda."
      },
      {
        id: "arama",
        baslik: "Her yerde arama",
        metin: "Ürünü ya da ekranı tek kutudan bulun, isterseniz aynı yerden asistana sorun."
      },
      {
        id: "bildirimler",
        baslik: "Bildirimler",
        metin: "Yeni sipariş, tahsilat makbuzu ve hatırlatmalar telefona gelir. Hangisinin geleceğini siz seçersiniz."
      }
    ]
  },
  {
    id: "musteriler",
    ad: "Müşteriler",
    ekranlar: [
      {
        id: "cariler",
        baslik: "Müşteri listesi",
        metin: "Bütün müşteriler bakiyesiyle listede. Gruba ya da temsilciye göre süzün."
      },
      {
        id: "cari-karti",
        baslik: "Müşteri kartı",
        metin: "Bakiye ve bütün hareketler tek ekranda. Teklif ve makbuz da buradan başlar."
      },
      {
        id: "ekstre",
        baslik: "Hesap ekstresi",
        metin: "Ekstreyi PDF ya da Excel olarak hazırlayın, müşteriye oradan gönderin."
      },
      {
        id: "aranacaklar",
        baslik: "Bugün aranacaklar",
        metin: "Vadesi geçen müşterileri listeye alın. Verdikleri ödeme sözü ve tarihi yanında durur."
      }
    ]
  },
  {
    id: "urun-fiyat",
    ad: "Ürün ve fiyat",
    ekranlar: [
      {
        id: "stoklar",
        baslik: "Stoklar",
        metin: "Depodaki miktar anında görünür. Ürünü adıyla ya da koduyla arayın."
      },
      {
        id: "stok-detay",
        baslik: "Ürün ayrıntısı",
        metin: "Ürünün kime, ne zaman ve kaça satıldığını, elde ne kaldığını görün."
      },
      {
        id: "muadil",
        baslik: "Muadil ürünler",
        metin: "Birbirinin yerine geçen ürünleri gruplayın. Biri kalmayınca ötekini önerin."
      },
      {
        id: "kampanyalar",
        baslik: "Kampanyalar",
        metin: "Geçerli kampanyalar bütün satış ekibinin telefonunda."
      }
    ]
  },
  {
    id: "teklif-siparis",
    ad: "Teklif ve sipariş",
    ekranlar: [
      {
        id: "teklif-hazirla",
        baslik: "Teklif hazırlama",
        metin: "Ürünü, iskontoyu ve dövizi seçin; teklif müşterinin yanında hazır olsun."
      },
      {
        id: "teklif-pdf",
        baslik: "Teklif PDF'i",
        metin: "Fiyatlı, fiyatsız ya da resimli PDF oluşur. WhatsApp ya da e-postayla gönderin."
      },
      {
        id: "teklifler",
        baslik: "Teklif takibi",
        metin: "Hangi teklif onay bekliyor, hangisi siparişe döndü görün."
      },
      {
        id: "siparisler",
        baslik: "Bekleyen siparişler",
        metin: "Teslim edilmemiş siparişler müşteri ve ürün bazında."
      },
      {
        id: "fabrika",
        baslik: "Sipariş önerisi",
        metin: "Satış hızına ve eldeki stoğa göre ne kadar mal istemeniz gerektiğini hesaplar."
      }
    ]
  },
  {
    id: "irsaliye-fatura",
    ad: "İrsaliye ve fatura",
    ekranlar: [
      {
        id: "irsaliye",
        baslik: "İrsaliye kesme",
        metin: "Tekliften ya da sıfırdan irsaliye, telefondan."
      },
      {
        id: "faturalastir",
        baslik: "Toplu faturalaştırma",
        metin: "Bekleyen irsaliyeleri seçin, faturaları birlikte kesin."
      },
      {
        id: "fatura",
        baslik: "Satış faturası",
        metin: "Fatura, e-Fatura ya da e-Arşiv olarak uygulamadan gönderilir."
      },
      {
        id: "gelen-belgeler",
        baslik: "Gelen e-belgeler",
        metin: "Tedarikçiden gelen fatura ve irsaliyeler okunur, kayda alınır."
      }
    ]
  },
  {
    id: "tahsilat-finans",
    ad: "Tahsilat ve finans",
    ekranlar: [
      {
        id: "makbuz",
        baslik: "Tahsilat makbuzu",
        metin: "Nakit, çek ya da senet; makbuz müşterinin yanında kesilir."
      },
      {
        id: "pos",
        baslik: "Kartla tahsilat",
        metin: "Müşterinin kartından tek çekim ya da taksitli tahsilat, telefondan."
      },
      {
        id: "cek-senet",
        baslik: "Çek ve senet",
        metin: "Kasadaki, ciro edilen ve bankadaki çek ve senetler tek yerde. Vadesi geçenler ayrıca görünür."
      },
      {
        id: "kasa",
        baslik: "Kasa defteri",
        metin: "Giren ve çıkan para, personel avansları ve kasada kalan."
      }
    ]
  },
  {
    id: "raporlar",
    ad: "Raporlar",
    ekranlar: [
      {
        id: "kar-zarar",
        baslik: "Kâr / Zarar",
        metin: "Ayın kârı, ürün grubu ve müşteri bazında."
      },
      {
        id: "satis-analizi",
        baslik: "Satış analizi",
        metin: "Satışı müşteri, ürün, marka ya da temsilciye göre inceleyin."
      },
      {
        id: "tahsilat-raporu",
        baslik: "Tahsilat raporu",
        metin: "Hangi temsilci ne kadar sattı, ne kadar topladı."
      },
      {
        id: "vade",
        baslik: "Vade ortalaması",
        metin: "Müşterinin borcunun ortalama vadesini ve vadesi geçen tutarı görün."
      },
      {
        id: "mutabakat",
        baslik: "Mutabakat",
        metin: "Mutabakat mektubunu PDF olarak hazırlayıp gönderin."
      },
      {
        id: "hedefler",
        baslik: "Prim hesaplama",
        metin: "Her temsilcinin satıştan ve tahsilattan hak ettiği prim, ay ay."
      }
    ]
  },
  {
    id: "sevkiyat-ekip",
    ad: "Sevkiyat ve ekip",
    ekranlar: [
      {
        id: "tir-takibi",
        baslik: "Tır takibi",
        metin: "Yoldaki mal, beklenen varış günü ve tırın içindekiler."
      },
      {
        id: "arac-sevk",
        baslik: "Araç sevk raporu",
        metin: "Hangi araç, hangi müşteriye ne götürdü."
      },
      {
        id: "puantaj",
        baslik: "Puantaj",
        metin: "Personelin çalıştığı günler, izinleri ve mesaisi. Ay sonunda PDF ya da Excel olarak alın."
      },
      {
        id: "mesajlar",
        baslik: "Ekip içi mesajlaşma",
        metin: "Ekip, uygulamadan çıkmadan birebir ya da grup halinde yazışır."
      }
    ]
  },
  {
    id: "asistan",
    ad: "Claude asistanı",
    ekranlar: [
      {
        id: "asistan-soru",
        baslik: "Sorun, cevaplasın",
        metin: "“Bu ay en çok kim aldı?” diye sorun; kendi verinizden cevap verir."
      },
      {
        id: "asistan-teklif",
        baslik: "Teklifi yazarak hazırlayın",
        metin: "İstediğiniz ürünleri yazın, teklif taslağını çıkarsın. Kaydetmeden önce size sorar."
      }
    ]
  },
  {
    id: "yonetim",
    ad: "Yönetim ve güvenlik",
    ekranlar: [
      {
        id: "yetkiler",
        baslik: "Kişiye göre yetki",
        metin: "Kim hangi ekranı görür, ne yapar siz belirlersiniz."
      },
      {
        id: "guvenlik",
        baslik: "Güvenli giriş",
        metin: "Uygulama telefonun kilidiyle açılır: parmak izi, yüz ya da şifre."
      }
    ]
  }
];
