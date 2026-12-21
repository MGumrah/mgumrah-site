import type { Metadata } from "next";
import { buildMetadata } from "../site-metadata";
import type { Locale } from "../locale";

const metin = {
  tr: { title: "Baron’s City kapalı beta", description: "Baron’s City’yi iPhone (TestFlight) ya da Android’de deneyin." },
  en: { title: "Baron’s City closed beta", description: "Try Baron’s City on iPhone (TestFlight) or Android." }
};

/**
 * Davet sayfası: arama motorlarına kapalı (noindex), sitemap ve menüde yok. Paylaşım kartında (WhatsApp) oyunun
 * simgesi görünür.
 */
export function betaMetadata(locale: Locale): Metadata {
  const { title, description } = metin[locale];
  const temel = buildMetadata({ locale, path: "/games/barons-city/beta", title, description });
  const simge = "https://mgumrah.com/images/arena2d-icon-v2.png";

  return {
    ...temel,
    robots: { index: false, follow: false },
    openGraph: { ...temel.openGraph, images: [{ url: simge, width: 512, height: 512, alt: "Baron’s City" }] },
    twitter: { card: "summary", title, description, images: [simge] }
  };
}
