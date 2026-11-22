"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiHatasi } from "./api";

/**
 * Son ödeme günü hatırlatması: üst şeritteki zil ve açılan küçük kart (YALNIZCA kişisel /borc; Balım ›
 * Borçlar ortak paneli bu dosyayı hiç içe aktarmaz). Cihaz başına açılır: izin ister, push servisine abone
 * olur, aboneliği /api/borc/bildirim'e kaydeder. Gönderen taraf worker/borc-bildirim.ts (günlük cron).
 *
 * Service worker: public/borc/sw.js, kapsamı /borc/ — hiçbir şeyi önbelleğe almaz, yalnızca bildirimi gösterir.
 * Tarayıcı kodu Balım'daki app/balim/bildirim.ts ile aynı kuralları izler (her biri sahada yaşanmış bir
 * arızadan çıktı); /borc ile Balım birbirini içe aktarmasın diye kopyalandı.
 */

const SW_ADRESI = "/borc/sw.js";
const SW_KAPSAMI = "/borc/";

function b64urlBayt(deger: string): Uint8Array<ArrayBuffer> {
  const b64 = deger.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (deger.length % 4)) % 4);
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

/** Ana ekrandan (tarayıcı çubuğu olmadan) mı açıldı. */
function uygulamaIcinde() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

/** iPadOS kendini Mac diye tanıtıyor; dokunma noktası ayırıyor. */
function iosMu() {
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

/** Sayfa açılışında bir kez; tekrar çağrılması zararsız. Fetch dinlemeyen bir SW: önbellek yok. */
function swKaydet() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register(SW_ADRESI, { scope: SW_KAPSAMI }).catch(() => undefined);
}

type PushDestegi = "var" | "yok" | "ios-kurulum" | "engelli";

function pushDestegi(): PushDestegi {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    // iOS'ta desteğin yokluğu "hiç olmayacak" değil, "önce ana ekrana ekle" demek (Safari 16.4+).
    return iosMu() && !uygulamaIcinde() ? "ios-kurulum" : "yok";
  }
  if (iosMu() && !uygulamaIcinde()) return "ios-kurulum";
  return Notification.permission === "denied" ? "engelli" : "var";
}

/** `serviceWorker.ready` hiç reddetmez: kayıt başarısızsa sonsuza kadar bekler. Zaman aşımlı bekleniyor. */
async function hazirSw(sinirMs = 10_000): Promise<ServiceWorkerRegistration | null> {
  return Promise.race([navigator.serviceWorker.ready, new Promise<null>((coz) => setTimeout(() => coz(null), sinirMs))]);
}

async function mevcutAbonelik(): Promise<PushSubscription | null> {
  if (!("serviceWorker" in navigator)) return null;
  const kayit = await hazirSw(4000);
  return kayit ? kayit.pushManager.getSubscription() : null;
}

type AboneOlSonucu = { ok: true; abonelik: PushSubscription } | { ok: false; mesaj: string };

/**
 * İzin ister ve abone olur. Yalnızca bir dokunuşun içinden çağrılmalı: kendiliğinden çıkan izin kutusu
 * çoğunlukla reddediliyor ve tarayıcılar reddi kalıcı sayıyor. requestPermission bu yüzden ilk ifade;
 * önüne bir await girerse iOS dokunuşu tüketilmiş sayıp çağrıyı sessizce reddediyor.
 */
async function aboneOl(acikAnahtar: string): Promise<AboneOlSonucu> {
  try {
    const izin = await Notification.requestPermission();
    if (izin === "denied") return { ok: false, mesaj: "Bildirim izni reddedildi. Tarayıcı ya da telefon ayarlarından bu site için açın." };
    if (izin !== "granted") return { ok: false, mesaj: "Bildirim izni verilmedi." };

    const kayit = await hazirSw();
    if (!kayit) return { ok: false, mesaj: "Bildirim servisi (service worker) başlatılamadı. Sayfayı yenileyip tekrar deneyin." };

    // Mevcut abonelik yeniden kullanılır: subscribe'ı ikinci kez çağırmak hata veriyor.
    const abonelik =
      (await kayit.pushManager.getSubscription()) ??
      (await kayit.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64urlBayt(acikAnahtar) }));
    return { ok: true, abonelik };
  } catch (hata) {
    if (iosMu() && !uygulamaIcinde()) return { ok: false, mesaj: "iPhone'da önce sayfayı ana ekrana ekleyin." };
    const e = hata as { name?: string; message?: string };
    // FCM kaydı kısıtlı Wi-Fi'de (5228-5230 portları kapalı) tam bu hatayla düşüyor; mobil veri o katmanı atlıyor.
    if (e?.name === "AbortError" || /push service error|Registration failed/i.test(e?.message ?? "")) {
      return { ok: false, mesaj: "Telefonun bildirim servisi kayıt yapamadı. Wi-Fi yerine mobil veriyle deneyin; olmazsa telefonu yeniden başlatıp tekrar deneyin." };
    }
    return { ok: false, mesaj: "Hatırlatmalar açılamadı. Tekrar deneyin." };
  }
}

type Gorunum =
  | { tur: "yukleniyor" }
  | { tur: "yok" }
  | { tur: "ios-kurulum" }
  | { tur: "engelli" }
  | { tur: "kurulmadi"; sebep: "tablo" | "anahtar" | undefined }
  | { tur: "kapali"; acikAnahtar: string }
  | { tur: "acik"; endpoint: string };

const hataMesaji = (e: unknown, varsayilan: string) => (e instanceof ApiHatasi ? e.message : varsayilan);

/** Üst şeritteki zil + açılan kart. */
export default function Hatirlatma() {
  const [acik, setAcik] = useState(false);
  const [gorunum, setGorunum] = useState<Gorunum>({ tur: "yukleniyor" });
  const [bu, setBu] = useState(false);
  const [isleniyor, setIsleniyor] = useState(false);
  const [mesaj, setMesaj] = useState<{ metin: string; hata: boolean } | null>(null);

  // Oturum açık olduğu sürece SW kayıtlı olsun (abonelik yenilenirse sunucuya haber verebilsin).
  useEffect(() => {
    swKaydet();
    void mevcutAbonelik().then((a) => setBu(a !== null), () => undefined);
  }, []);

  const yenile = useCallback(async () => {
    const destek = pushDestegi();
    if (destek !== "var") {
      setGorunum({ tur: destek });
      return;
    }
    try {
      const abonelik = await mevcutAbonelik();
      const d = await api.bildirimDurum(abonelik?.endpoint ?? "");
      if (!d.hazir || !d.acikAnahtar) setGorunum({ tur: "kurulmadi", sebep: d.sebep });
      else if (abonelik && d.kayitli) setGorunum({ tur: "acik", endpoint: abonelik.endpoint });
      else setGorunum({ tur: "kapali", acikAnahtar: d.acikAnahtar });
      setBu(Boolean(abonelik && d.kayitli));
    } catch (e) {
      setMesaj({ metin: hataMesaji(e, "Durum alınamadı."), hata: true });
    }
  }, []);

  // Kart her açıldığında güncel durumu sor.
  useEffect(() => {
    if (!acik) return;
    setMesaj(null);
    void yenile();
    const tus = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, [acik, yenile]);

  async function ac(acikAnahtar: string) {
    setIsleniyor(true);
    setMesaj(null);
    const s = await aboneOl(acikAnahtar);
    if (!s.ok) {
      setMesaj({ metin: s.mesaj, hata: true });
      setIsleniyor(false);
      await yenile(); // izin reddedildiyse görünüm "engelli"ye döner
      return;
    }
    try {
      await api.bildirimAc(s.abonelik.toJSON());
      setMesaj({ metin: "Hatırlatmalar bu cihazda açıldı.", hata: false });
    } catch (e) {
      setMesaj({ metin: hataMesaji(e, "Kaydedilemedi. Tekrar deneyin."), hata: true });
    }
    await yenile();
    setIsleniyor(false);
  }

  async function kapat(endpoint: string) {
    setIsleniyor(true);
    setMesaj(null);
    try {
      await api.bildirimKapat(endpoint);
      await (await mevcutAbonelik())?.unsubscribe().catch(() => false);
      setMesaj({ metin: "Hatırlatmalar bu cihazda kapatıldı.", hata: false });
    } catch (e) {
      setMesaj({ metin: hataMesaji(e, "Kapatılamadı. Tekrar deneyin."), hata: true });
    }
    await yenile();
    setIsleniyor(false);
  }

  async function dene(endpoint: string) {
    setIsleniyor(true);
    setMesaj(null);
    try {
      await api.bildirimDene(endpoint);
      setMesaj({ metin: "Deneme bildirimi gönderildi; birkaç saniye içinde gelmeli.", hata: false });
    } catch (e) {
      setMesaj({ metin: hataMesaji(e, "Deneme bildirimi gönderilemedi."), hata: true });
      await yenile();
    }
    setIsleniyor(false);
  }

  const etiket = bu ? "Son ödeme hatırlatması: bu cihazda açık" : "Son ödeme hatırlatması";
  return (
    <div className="hatirlatma">
      <button type="button" className="ikon-dugme" onClick={() => setAcik((a) => !a)} aria-expanded={acik} aria-label={etiket} title={etiket}>
        {bu ? "🔔" : "🔕"}
      </button>
      {acik && (
        <section className="hatirlatma-kart" aria-label="Son ödeme hatırlatması">
          <header>
            <h2>Son ödeme hatırlatması</h2>
            <button type="button" className="ikon-dugme" onClick={() => setAcik(false)} aria-label="Kapat">
              ×
            </button>
          </header>
          <p className="not">Bir kartın son ödeme günü yarın ya da bugünse, sabah 09:00&apos;da bu cihaza bildirim gelir. Bildirimde tutar ve kart adı yazmaz; ayrıntı için dokunun.</p>

          {gorunum.tur === "yukleniyor" && <p className="not">Yükleniyor…</p>}
          {gorunum.tur === "yok" && <p className="not">Bu tarayıcı bildirimleri desteklemiyor.</p>}
          {gorunum.tur === "ios-kurulum" && <p className="not">iPhone&apos;da bildirim için önce bu sayfayı ana ekrana ekleyin (Paylaş ▸ Ana Ekrana Ekle), sonra oradan açıp bu düğmeye dönün.</p>}
          {gorunum.tur === "engelli" && <p className="not">Bu cihazda bildirim izni kapalı. Tarayıcı ya da telefon ayarlarından bu site için bildirimi açın.</p>}
          {gorunum.tur === "kurulmadi" && (
            <p className="not">
              Hatırlatmalar sunucuda henüz kurulu değil
              {gorunum.sebep === "tablo" ? " (veritabanı güncellemesi bekleniyor)." : gorunum.sebep === "anahtar" ? " (bildirim anahtarı tanımlı değil)." : "."}
            </p>
          )}

          {gorunum.tur === "kapali" && (
            <button type="button" className="birinci" disabled={isleniyor} onClick={() => void ac(gorunum.acikAnahtar)}>
              {isleniyor ? "Açılıyor…" : "Hatırlatmaları aç"}
            </button>
          )}
          {gorunum.tur === "acik" && (
            <div className="hatirlatma-dugmeler">
              <button type="button" className="ikinci" disabled={isleniyor} onClick={() => void dene(gorunum.endpoint)}>
                Deneme bildirimi gönder
              </button>
              <button type="button" className="ikinci" disabled={isleniyor} onClick={() => void kapat(gorunum.endpoint)}>
                Bu cihazda kapat
              </button>
            </div>
          )}

          {mesaj && (
            <p className={mesaj.hata ? "hata" : "not"} role={mesaj.hata ? "alert" : "status"}>
              {mesaj.metin}
            </p>
          )}
          <p className="not">Ödeme yaptıktan sonra kartın güncel durumunu girerseniz (ekstre ya da borç 0) o kart için hatırlatma gelmez. Tarihi bankanın yazdığı gün girilmemişse kesim ve son ödeme gününden hesaplanır; hafta sonuna denk gelirse banka günü kaydırmış olabilir.</p>
        </section>
      )}
    </div>
  );
}
