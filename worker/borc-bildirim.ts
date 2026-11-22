/**
 * /borc — son ödeme günü hatırlatması (web push).
 *
 * İki parça, ikisi de YALNIZCA kişisel /borc içindir (Balım › Borçlar'da push bilerek yok, bkz. README):
 *  - borcBildirimUcu: /api/borc/bildirim/* — cihaz aboneliğini kaydeder/siler/dener. worker/borc.ts oturumu
 *    doğruladıktan SONRA çağırır; bu dosya "kim?" sorusunu sormaz.
 *  - borcHatirlatmalari: günlük cron (wrangler.jsonc, 06:00 UTC = 09:00 İstanbul). Bugün ya da yarın son ödeme
 *    günü olan kartları bulur (app/borc/hesap.ts → sonOdemeHatirlatmalari) ve tek bildirim gönderir.
 *
 * Gizlilik: bildirim kilit ekranına düşer; bu yüzden metinde TUTAR da KART ADI da yok, yalnızca sayı
 * ("Yarın 2 kartın son ödeme günü."). Ayrıntı, bildirime dokununca açılan takvimde (oturumla).
 *
 * Kapalı kalma: tablolar (migrations/borc/0004_bildirim.sql) ya da VAPID anahtarı yoksa bu dosya HİÇBİR
 * ŞEY atmaz — durum "hazır değil" der, yazma uçları 503 verir, cron sessizce çıkar; borç takibi çalışır.
 *
 * Aynı gün tekrar bildirim yok: gün başına bir kayıt (bildirim_gonderimleri). Hiçbir cihaza ulaşılamadıysa
 * kayıt geri alınır, yeniden çalışırsa tekrar denenir.
 *
 * VAPID: BORC_VAPID_ACIK/OZEL varsa onlar, yoksa Balım'ın BALIM_VAPID_ACIK/OZEL çifti (yeni anahtar şart
 * değil). Çiftin yarısı asla karıştırılmaz. Balım'ınkini YENİLEME: tüm abonelikler sessizce kesilir.
 *
 * Tipler index.ts'teki gerekçeyle satır içinde (workers-types ile DOM tipleri çakışır).
 */

import { istanbulBugun, sonOdemeHatirlatmalari } from "../app/borc/hesap";
import { VARSAYILAN_AYARLAR } from "../app/borc/ortak";
import { BORC_TABLOLARI, govdeOku, GecersizGirdi, veriOku, type CekirdekAyari, type D1Veritabani } from "./borc-cekirdek";
import { pushGonder, type PushHedefi, type PushSonucu, type VapidAnahtarlari } from "./web-push";

export type BorcBildirimEnv = {
  /** Yoksa /api/borc 503 döner; wrangler.jsonc'taki d1_databases kaydı. */
  BORC_DB?: D1Veritabani;
  /** İsteğe bağlı: yalnızca /borc için ayrı VAPID çifti (`node scripts/balim-vapid.mjs` ile üretilir). */
  BORC_VAPID_ACIK?: string;
  BORC_VAPID_OZEL?: string;
  /** Balım'ın çifti: BORC_VAPID_* yoksa bu kullanılır. */
  BALIM_VAPID_ACIK?: string;
  BALIM_VAPID_OZEL?: string;
};

export type Gonderici = (hedef: PushHedefi, yuk: unknown, anahtarlar: VapidAnahtarlari, aciliyet?: "normal" | "high") => Promise<PushSonucu>;

export type BildirimYuku = {
  baslik: string;
  govde: string;
  /** Tıklanınca açılacak site içi yol (service worker yalnızca /borc/ altını açar). */
  adres: string;
  /** Aynı etiketli bildirim öncekinin yerine geçer. */
  etiket: string;
};

const CEKIRDEK: CekirdekAyari = { tablolar: BORC_TABLOLARI, varsayilanKur: VARSAYILAN_AYARLAR.usdTry };

const ADRES = "/borc/#takvim";
const KURULMADI = "Hatırlatmalar henüz kurulmadı.";
/** Günlük kayıtlar bu kadar gün tutulur; sonrası her çalışmada silinir. */
const KAYIT_OMRU_GUN = 60;

function vapidAnahtarlari(env: BorcBildirimEnv): VapidAnahtarlari | null {
  const cifti = (acik?: string, ozel?: string) => {
    const a = acik?.trim();
    const o = ozel?.trim();
    return a && o ? { acik: a, ozel: o } : null;
  };
  const cift = cifti(env.BORC_VAPID_ACIK, env.BORC_VAPID_OZEL) ?? cifti(env.BALIM_VAPID_ACIK, env.BALIM_VAPID_OZEL);
  return cift ? { ...cift, konu: "mailto:support@mgumrah.com" } : null;
}

/** Tablo yoksa (0004 henüz uygulanmadı) D1 "no such table" der; bu bir arıza değil, "kapalı" demektir. */
function tabloYok(hata: unknown) {
  const metin = hata instanceof Error ? `${hata.message} ${(hata.cause as Error | undefined)?.message ?? ""}` : String(hata);
  return /no such table/i.test(metin);
}

/** Bildirim metni: yalnızca sayılar. Hiç kart yoksa bildirim de yok. */
export function hatirlatmaYuku(bugun: number, yarin: number): BildirimYuku | null {
  if (bugun + yarin === 0) return null;
  const govde =
    bugun && yarin
      ? `Bugün ${bugun}, yarın ${yarin} kartın son ödeme günü.`
      : bugun
        ? `Bugün ${bugun} kartın son ödeme günü.`
        : `Yarın ${yarin} kartın son ödeme günü.`;
  return { baslik: "Borç takibi", govde, adres: ADRES, etiket: "borc-son-odeme" };
}

/* ── Abonelik uçları ───────────────────────────────────────────────────── */

type Govde = Record<string, unknown>;

const kirp = (deger: unknown, enFazla: number) => {
  const t = typeof deger === "string" ? deger.trim() : "";
  if (t.length > enFazla) throw new GecersizGirdi("Abonelik okunamadı.");
  return t;
};

/**
 * Sunucu bu adrese POST atacak: yalnızca tarayıcıların gerçek push servisleri kabul edilir. Açık
 * bırakılsa, oturumu olan biri Worker'a istediği adrese istek attırabilirdi. (Balım'daki liste.)
 */
const PUSH_SERVISLERI = [/\.googleapis\.com$/, /\.mozilla\.com$/, /\.mozaws\.net$/, /\.push\.apple\.com$/, /\.notify\.windows\.com$/];

function abonelikOku(deger: unknown, request: Request) {
  const kayit = (deger && typeof deger === "object" ? deger : {}) as Govde;
  const anahtarlar = (kayit.keys && typeof kayit.keys === "object" ? kayit.keys : {}) as Govde;
  const endpoint = kirp(kayit.endpoint, 1000);
  const p256dh = kirp(anahtarlar.p256dh, 200);
  const auth = kirp(anahtarlar.auth, 100);

  let adres: URL;
  try {
    adres = new URL(endpoint);
  } catch {
    throw new GecersizGirdi("Abonelik okunamadı.");
  }
  // `wrangler dev` altında sahte bir push sunucusuyla uçtan uca deneme yapılabilsin.
  const yerelDeneme =
    new URL(request.url).hostname === "localhost" && (adres.hostname === "127.0.0.1" || adres.hostname === "localhost");
  if (!yerelDeneme && (adres.protocol !== "https:" || !PUSH_SERVISLERI.some((kalip) => kalip.test(adres.hostname)))) {
    throw new GecersizGirdi("Bu tarayıcının bildirim servisi tanınmadı.");
  }
  if (!/^[A-Za-z0-9_-]{60,120}$/.test(p256dh) || !/^[A-Za-z0-9_-]{16,40}$/.test(auth)) {
    throw new GecersizGirdi("Abonelik anahtarları okunamadı.");
  }
  return { endpoint, p256dh, auth };
}

export type BildirimYaniti = { durum: number; govde: Record<string, unknown> };

const hata = (durum: number, mesaj: string): BildirimYaniti => ({ durum, govde: { ok: false, hata: mesaj } });
const simdi = () => new Date().toISOString();

/**
 * /api/borc/bildirim[/durum|/deneme]. `alt` yolun son parçası. Oturum doğrulanmış olmalı (worker/borc.ts).
 *  POST durum  { endpoint? } → { hazir, sebep?, acikAnahtar, kayitli }  (tarayıcı abone olmadan önce bunu sorar)
 *  PUT         { abonelik }  → bu cihazı kaydeder (aynı cihaz tek satır)
 *  DELETE      { endpoint }  → bu cihazı siler
 *  POST deneme { endpoint }  → bu cihaza deneme bildirimi
 */
export async function borcBildirimUcu(
  db: D1Veritabani,
  env: BorcBildirimEnv,
  request: Request,
  alt: string | undefined,
  kullaniciId: number,
  gonder: Gonderici = pushGonder
): Promise<BildirimYaniti> {
  const yontem = request.method.toUpperCase();
  const anahtarlar = vapidAnahtarlari(env);

  try {
    if (alt === "durum" && yontem === "POST") {
      const endpoint = kirp((await govdeOku(request)).endpoint, 1000);
      let kayitli = false;
      try {
        kayitli = Boolean(
          await db.prepare("SELECT id FROM bildirim_abonelikleri WHERE endpoint = ? AND kullanici_id = ?").bind(endpoint, kullaniciId).first()
        );
      } catch (e) {
        if (!tabloYok(e)) throw e;
        return { durum: 200, govde: { ok: true, hazir: false, sebep: "tablo", acikAnahtar: null, kayitli: false } };
      }
      if (!anahtarlar) return { durum: 200, govde: { ok: true, hazir: false, sebep: "anahtar", acikAnahtar: null, kayitli } };
      return { durum: 200, govde: { ok: true, hazir: true, acikAnahtar: anahtarlar.acik, kayitli } };
    }

    if (!anahtarlar) return hata(503, KURULMADI);

    if (!alt && yontem === "PUT") {
      const abonelik = abonelikOku((await govdeOku(request)).abonelik, request);
      const zaman = simdi();
      // Aynı cihaz (endpoint) yeniden kaydedilirse satır güncellenir, çoğalmaz.
      await db
        .prepare(
          `INSERT INTO bildirim_abonelikleri (kullanici_id, endpoint, p256dh, auth, cihaz, olusturuldu, guncellendi)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT (endpoint) DO UPDATE SET
             kullanici_id = excluded.kullanici_id, p256dh = excluded.p256dh, auth = excluded.auth,
             cihaz = excluded.cihaz, guncellendi = excluded.guncellendi`
        )
        .bind(kullaniciId, abonelik.endpoint, abonelik.p256dh, abonelik.auth, (request.headers.get("user-agent") ?? "").slice(0, 200), zaman, zaman)
        .run();
      return { durum: 200, govde: { ok: true, kayitli: true } };
    }

    if (!alt && yontem === "DELETE") {
      const endpoint = kirp((await govdeOku(request)).endpoint, 1000);
      await db.prepare("DELETE FROM bildirim_abonelikleri WHERE endpoint = ? AND kullanici_id = ?").bind(endpoint, kullaniciId).run();
      return { durum: 200, govde: { ok: true, kayitli: false } };
    }

    if (alt === "deneme" && yontem === "POST") {
      const endpoint = kirp((await govdeOku(request)).endpoint, 1000);
      const hedef = endpoint
        ? await db
            .prepare("SELECT id, endpoint, p256dh, auth FROM bildirim_abonelikleri WHERE endpoint = ? AND kullanici_id = ?")
            .bind(endpoint, kullaniciId)
            .first<{ id: number; endpoint: string; p256dh: string; auth: string }>()
        : null;
      if (!hedef) return hata(404, "Bu cihazın bildirim kaydı bulunamadı. Hatırlatmaları kapatıp yeniden açın.");

      const yuk: BildirimYuku = { baslik: "Borç takibi", govde: "Hatırlatmalar bu cihazda çalışıyor.", adres: ADRES, etiket: "borc-deneme" };
      const sonuc = await gonder(hedef, yuk, anahtarlar, "high");
      if (sonuc.ok) return { durum: 200, govde: { ok: true } };
      if (sonuc.kalici) {
        await db.prepare("DELETE FROM bildirim_abonelikleri WHERE id = ?").bind(hedef.id).run();
        return hata(410, "Bu cihazın bildirim kaydı geçersiz olmuş. Hatırlatmaları kapatıp yeniden açın.");
      }
      return hata(502, `Bildirim servisi kabul etmedi (${sonuc.durum || "bağlantı kurulamadı"}). Biraz sonra tekrar deneyin.`);
    }

    return hata(405, "Desteklenmeyen işlem.");
  } catch (e) {
    if (tabloYok(e)) return hata(503, KURULMADI);
    throw e; // GecersizGirdi → borcApi 400; gerisi → 500 (yalnızca hata türü loglanır)
  }
}

/* ── Günlük hatırlatma (cron) ──────────────────────────────────────────── */

export type HatirlatmaSonucu = "kapali" | "abone-yok" | "bugun-yok" | "zaten-gonderildi" | "gonderildi" | "gonderilemedi" | "hata";

type AbonelikSatiri = { id: number; endpoint: string; p256dh: string; auth: string };

async function hatirla(db: D1Veritabani, anahtarlar: VapidAnahtarlari, an: Date, gonder: Gonderici): Promise<HatirlatmaSonucu> {
  const abonelikler = await db.prepare("SELECT id, endpoint, p256dh, auth FROM bildirim_abonelikleri").all<AbonelikSatiri>();
  if (!abonelikler.results.length) return "abone-yok";

  await db
    .prepare("DELETE FROM bildirim_gonderimleri WHERE gonderildi < ?")
    .bind(new Date(an.getTime() - KAYIT_OMRU_GUN * 86_400_000).toISOString())
    .run();

  const bugun = istanbulBugun(an);
  const liste = sonOdemeHatirlatmalari(await veriOku(db, CEKIRDEK), bugun);
  const yuk = hatirlatmaYuku(liste.filter((h) => h.kalanGun === 0).length, liste.filter((h) => h.kalanGun === 1).length);
  if (!yuk) return "bugun-yok";

  // Günde en çok bir bildirim: kaydı ÖNCE al (INSERT OR IGNORE atomik), yoksa göndermeden çık.
  const anahtar = `son-odeme:${bugun}`;
  const kayit = await db.prepare("INSERT OR IGNORE INTO bildirim_gonderimleri (anahtar, gonderildi) VALUES (?, ?)").bind(anahtar, an.toISOString()).run();
  if (!kayit.meta.changes) return "zaten-gonderildi";

  const sonuclar = await Promise.all(abonelikler.results.map(async (a) => ({ a, sonuc: await gonder(a, yuk, anahtarlar, "high") })));
  const gecersiz = sonuclar.filter(({ sonuc }) => !sonuc.ok && sonuc.kalici).map(({ a }) => a.id);
  if (gecersiz.length) {
    await db.prepare(`DELETE FROM bildirim_abonelikleri WHERE id IN (${gecersiz.map(() => "?").join(", ")})`).bind(...gecersiz).run();
  }

  if (sonuclar.some(({ sonuc }) => sonuc.ok)) return "gonderildi";
  if (gecersiz.length === sonuclar.length) return "abone-yok"; // hepsi tarayıcıda iptal edilmiş: yeniden denenecek bir şey yok
  // Kimseye ulaşılamadı (geçici hata): kaydı geri al ki yeniden çalışırsa tekrar denensin.
  await db.prepare("DELETE FROM bildirim_gonderimleri WHERE anahtar = ?").bind(anahtar).run();
  for (const { sonuc } of sonuclar) if (!sonuc.ok && !sonuc.kalici) console.error("borc hatirlatma", sonuc.durum);
  return "gonderilemedi";
}

/**
 * Her gün 09:00'da (index.ts'teki cron): bugün ya da yarın son ödeme günü olan kart varsa tek bildirim.
 * HİÇ THROW ETMEZ: anahtar/tablo yoksa sessizce "kapali"; beklenmeyen hata yalnızca türüyle loglanır
 * (SQL ve rakam loga yazılmaz). Balım'ın hatırlatmasından bağımsızdır.
 */
export async function borcHatirlatmalari(env: BorcBildirimEnv, an: Date = new Date(), gonder: Gonderici = pushGonder): Promise<HatirlatmaSonucu> {
  const db = env.BORC_DB;
  const anahtarlar = vapidAnahtarlari(env);
  if (!db || !anahtarlar) return "kapali";
  try {
    return await hatirla(db, anahtarlar, Number.isFinite(an.getTime()) ? an : new Date(), gonder);
  } catch (e) {
    if (tabloYok(e)) return "kapali";
    console.error("borc hatirlatma: beklenmeyen hata", e instanceof Error ? e.name : "bilinmiyor");
    return "hata";
  }
}
