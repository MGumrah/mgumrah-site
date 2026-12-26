import type { Metadata } from "next";
import Tanitim from "../../tanitim-content";
import { gorunenBolumler, kapakKartlari } from "../../tanitim-gorsel";
import { SITE_URL } from "../../site-metadata";
import "../../tanitim.css";

const baslik = "Satış, sevkiyat ve finans tek uygulamada";
const aciklama = "Müşteri, stok, teklif, sipariş, fatura ve tahsilat: ekran ekran kısa tanıtım.";
const kart = `${SITE_URL}/tr/tanitim/og.png`;

/**
 * Müşteriye gösterilen ve bağlantı olarak gönderilen tanıtım. Şimdilik arama
 * motorlarına kapalı; menüde ve site haritasında yok, yalnız Türkçe. Sitenin
 * üst menüsü ve alt bilgisi burada çizilmez (site-config → OWN_SHELL_ROUTES).
 */
export const metadata: Metadata = {
  title: { absolute: `${baslik} | MGumrah` },
  description: aciklama,
  robots: { index: false, follow: false },
  openGraph: {
    title: baslik,
    description: aciklama,
    url: `${SITE_URL}/tr/tanitim/`,
    siteName: "MGumrah",
    locale: "tr_TR",
    type: "website",
    images: [{ url: kart, width: 1200, height: 630, alt: baslik }]
  },
  twitter: { card: "summary_large_image", title: baslik, description: aciklama, images: [kart] }
};

export default function TanitimSayfasi() {
  const bolumler = gorunenBolumler();
  return <Tanitim bolumler={bolumler} kapak={kapakKartlari(bolumler)} />;
}
