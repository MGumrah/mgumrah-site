import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { GORSEL_SURUMU, tanitimBolumleri, type TanitimEkrani } from "./tanitim-data";

/**
 * Derleme sırasında çalışır (statik çıktı): içerik listesini diskteki
 * görüntülerle eşler. Görüntüsü olmayan ekran, ekranı kalmayan bölüm listeden
 * düşer; sayfada boş kutu ya da kırık resim kalmaz.
 */

export type Kart = TanitimEkrani & { src: string; en: number; boy: number };
export type KartBolumu = { id: string; ad: string; kartlar: Kart[] };

const klasor = join(process.cwd(), "public", "images", "tanitim", GORSEL_SURUMU);

/** WebP başlığından piksel ölçüsü; sayfa görüntü yüklenmeden yerini ayırabilsin. */
function webpOlcusu(yol: string): { en: number; boy: number } {
  const b = readFileSync(yol);
  const tur = b.toString("latin1", 12, 16);
  if (tur === "VP8X") return { en: b.readUIntLE(24, 3) + 1, boy: b.readUIntLE(27, 3) + 1 };
  if (tur === "VP8L") {
    const bit = b.readUInt32LE(21);
    return { en: (bit & 0x3fff) + 1, boy: ((bit >> 14) & 0x3fff) + 1 };
  }
  if (tur === "VP8 ") return { en: b.readUInt16LE(26) & 0x3fff, boy: b.readUInt16LE(28) & 0x3fff };
  throw new Error(`WebP okunamadı: ${yol}`);
}

export function gorunenBolumler(): KartBolumu[] {
  const eksik: string[] = [];
  const bolumler = tanitimBolumleri
    .map(({ id, ad, ekranlar }) => ({
      id,
      ad,
      kartlar: ekranlar.flatMap((ekran): Kart[] => {
        const yol = join(klasor, `${ekran.id}.webp`);
        if (!existsSync(yol)) {
          eksik.push(ekran.id);
          return [];
        }
        return [{ ...ekran, src: `/images/tanitim/${GORSEL_SURUMU}/${ekran.id}.webp`, ...webpOlcusu(yol) }];
      })
    }))
    .filter((bolum) => bolum.kartlar.length > 0);

  if (eksik.length > 0) console.log(`Tanıtım: görüntüsü olmadığı için gizlenen ekranlar: ${eksik.join(", ")}`);
  return bolumler;
}
