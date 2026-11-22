#!/usr/bin/env node
/**
 * /borc son ödeme günü hatırlatmasının (web push) testi — `node scripts/borc-bildirim-test.mjs`.
 *
 *  1. Olay seçimi (saf, app/borc/hesap.ts → sonOdemeHatirlatmalari): hangi kart, hangi gün; Şubat/yıl sonu;
 *     takvimin göstermediği "ekstresi kesilmiş ama tarihi girilmemiş" kart; ödenecek borcu olmayan kart.
 *  2. Gizlilik: bildirimin ŞİFRESİ ÇÖZÜLMÜŞ gövdesinde tutar da kart adı da yok (gerçek şifreleme, sahte push sunucusu).
 *  3. Worker: abonelik uçları (oturum, doğrulama), günlük cron (gün başına bir kez, hata durumunda yeniden deneme,
 *     İstanbul günü), tablo/anahtar yokken sessizce kapalı, Balım'dan bağımsızlık.
 *  4. Statik dosyalar: /borc/sw.js önbellek tutmaz, kapsamı /borc/.
 *
 * Worker'ın GERÇEK kodu esbuild ile paketlenir, GERÇEK migration dosyalarıyla node:sqlite üstünde çalışır.
 * Yalnızca UYDURMA veri var.
 */

import assert from "node:assert/strict";
import { createDecipheriv, createECDH, hkdfSync, pbkdf2Sync, randomBytes } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";
import { gunEkle, istanbulBugun, sonOdemeHatirlatmalari, takvimOlaylari } from "../app/borc/hesap.ts";
import { kok, paketle, veritabani } from "./lib/d1-sahte.mjs";

const TL = (n) => Math.round(n * 100);
const oku = (yol) => readFileSync(join(kok, yol), "utf8");

const gecici = mkdtempSync(join(tmpdir(), "borc-bildirim-test-"));
after(() => rmSync(gecici, { recursive: true, force: true }));

/* ── 1. Olay seçimi ───────────────────────────────────────────────────── */

const AYARLAR = {
  vergiCarpani: 1.3,
  kartFaiziAlt: 0.035,
  kartFaiziUst: 0.04,
  faizEsigi: TL(25_000),
  kmhFaizi: 0.0425,
  varsayilanAsgariOrani: 0.4,
  usdTry: 50,
  eldekiNakit: 0
};
const hesap = (id, ad, tur, ek = {}) => ({ id, ad, tur, limit: 0, kesimGunu: null, sonOdemeGunu: null, asgariOrani: null, sira: id, ...ek });
const durum = (id, hesapId, tarih, borc, ek = {}) => ({ id, hesapId, tarih, ay: tarih.slice(0, 7), borc, limit: null, ekstre: null, asgari: null, sonOdeme: null, not: "", ...ek });
const islem = (id, hesapId, tarih, tutar) => ({ id, tarih, hesapId, aciklama: "x", tutar, taksit: 1, ekstreAy: tarih.slice(0, 7), kategori: "", not: "" });
const veriYap = ({ hesaplar = [], durumlar = [], islemler = [] }) => ({ ayarlar: AYARLAR, hesaplar, durum: durumlar, islemler, gelirler: [], duzenliGelirler: [] });
const kart = (id, kesimGunu, sonOdemeGunu, ad = `Kart ${id}`) => hesap(id, ad, "kart", { limit: TL(100_000), kesimGunu, sonOdemeGunu });
const secim = (v, bugun) => sonOdemeHatirlatmalari(v, bugun).map((h) => `${h.hesapId}:${h.tarih}:${h.kalanGun}${h.tahmini ? "~" : ""}`);

test("olay seçimi: girilmiş kesin tarih yarın ve bugün hatırlatılır; iki gün öncesi ve geçmiş hatırlatılmaz", () => {
  const v = veriYap({ hesaplar: [kart(1, 9, 20)], durumlar: [durum(1, 1, "2026-11-10", TL(5_000), { sonOdeme: "2026-11-20", ekstre: TL(3_000) })] });
  assert.deepEqual(secim(v, "2026-11-19"), ["1:2026-11-20:1"]);
  assert.deepEqual(secim(v, "2026-11-20"), ["1:2026-11-20:0"]);
  assert.deepEqual(secim(v, "2026-11-18"), [], "iki gün önce henüz değil");
  assert.deepEqual(secim(v, "2026-11-21"), [], "tarih geçti");
});

test("olay seçimi: takvim, ekstresi kesilmiş ama tarihi girilmemiş kartı göstermez; hatırlatma türetilmiş tarihle yine de uyarır", () => {
  const v = veriYap({ hesaplar: [kart(1, 9, 20)], durumlar: [durum(1, 1, "2026-11-10", TL(5_000))] });
  assert.deepEqual(
    takvimOlaylari(v, "2026-11-19", 2).filter((o) => o.tur === "sonOdeme"),
    [],
    "bu, hatırlatmanın doğrudan takvimOlaylari'na dayanamamasının nedeni"
  );
  assert.deepEqual(secim(v, "2026-11-19"), ["1:2026-11-20:1~"]);
  assert.deepEqual(secim(v, "2026-11-20"), ["1:2026-11-20:0~"]);
});

test("olay seçimi: kesin tarih varsa aynı ekstrenin türetilmiş tarihi ayrıca hatırlatılmaz (hafta sonuna kayan tarih)", () => {
  // Banka 20 Kasım Cuma yerine 23 Kasım Pazartesi yazdı.
  const v = veriYap({ hesaplar: [kart(1, 9, 20)], durumlar: [durum(1, 1, "2026-11-10", TL(5_000), { sonOdeme: "2026-11-23" })] });
  assert.deepEqual(secim(v, "2026-11-19"), [], "20'sinde değil: tarihi bankanın yazdığı 23'ü");
  assert.deepEqual(secim(v, "2026-11-22"), ["1:2026-11-23:1"]);
  assert.deepEqual(secim(v, "2026-11-23"), ["1:2026-11-23:0"]);
});

test("olay seçimi: ay sonu ve yıl sonu — Şubat'ta 31'i olmayan ay, artık yıl, yılbaşına taşan ekstre", () => {
  const sub = (kesim, odeme) => veriYap({ hesaplar: [kart(1, kesim, odeme)], durumlar: [durum(1, 1, "2026-01-02", TL(5_000))] });
  // Son ödeme günü 31 olan kart: Şubat'ta ayın son günü (28), artık yılda 29.
  assert.deepEqual(secim(sub(15, 31), "2027-02-27"), ["1:2027-02-28:1~"]);
  assert.deepEqual(secim(sub(15, 31), "2028-02-28"), ["1:2028-02-29:1~"]);
  // Kesim 31: 30 günlük ayda ayın son günü; son ödeme ertesi ayın 10'u.
  assert.deepEqual(secim(sub(31, 10), "2026-12-09"), ["1:2026-12-10:1~"]);
  // Aralık 28 kesimi, 5 Ocak son ödemesi: yıl sınırı.
  assert.deepEqual(secim(sub(28, 5), "2027-01-04"), ["1:2027-01-05:1~"]);
  // Aynı ay içindeki ekstre: 9'u kesilir, 20'si öder (30 gün öncesi pencerede kalmalı).
  assert.deepEqual(secim(sub(1, 31), "2026-12-30"), ["1:2026-12-31:1~"], "kesimden ~30 gün sonraki son ödeme de yakalanır");
});

test("olay seçimi: ödenecek borcu olmadığı bilinen kart hatırlatılmaz; bilinmeyen kart hatırlatılır", () => {
  const hep = (durumlar, islemler = []) => secim(veriYap({ hesaplar: [kart(1, 9, 20)], durumlar, islemler }), "2026-11-19");

  assert.deepEqual(hep([durum(1, 1, "2026-11-10", 0, { sonOdeme: "2026-11-20" })]), [], "borç 0");
  assert.deepEqual(hep([durum(1, 1, "2026-11-10", TL(5_000), { sonOdeme: "2026-11-20", ekstre: 0 })]), [], "kesilen ekstre 0");
  assert.deepEqual(hep([durum(1, 1, "2026-11-10", 0)]), [], "borç 0, tarih girilmemiş");
  assert.deepEqual(hep([durum(1, 1, "2026-11-10", 0)], [islem(1, 1, "2026-11-12", TL(900))]), ["1:2026-11-20:1~"], "ölçümden sonra harcama girilmiş: borç bilinmiyor, uyar");
  assert.deepEqual(hep([durum(1, 1, "2026-11-10", TL(5_000))]), ["1:2026-11-20:1~"], "borç var");
  assert.deepEqual(hep([]), [], "hiç ölçüm ve harcama yok: borca dair bir kanıt yok");
  assert.deepEqual(hep([], [islem(1, 1, "2026-11-05", TL(900))]), ["1:2026-11-20:1~"], "ölçüm yok ama harcama var");
});

test("olay seçimi: KMH ve diğer borçlar, ve başka kartın tarihi karışmaz; aynı gün iki kart ayrı sayılır", () => {
  const v = veriYap({
    hesaplar: [kart(1, 9, 20), hesap(2, "KMH", "kmh", { kesimGunu: 9, sonOdemeGunu: 20 }), hesap(3, "İş", "diger", { sonOdemeGunu: 20 }), kart(4, 9, 20), kart(5, 9, 25)],
    durumlar: [1, 2, 3, 4, 5].map((id) => durum(id, id, "2026-11-10", TL(1_000)))
  });
  assert.deepEqual(secim(v, "2026-11-19").sort(), ["1:2026-11-20:1~", "4:2026-11-20:1~"]);
});

/* ── 2. Ortak zemin: sahte push sunucusu, anahtarlar, şifre çözme ─────── */

const b64url = (b) => Buffer.from(b).toString("base64url");
const KART_ADI = "Gizli Banka Kartı";
// Sızıntı taraması: ekstre 98.765,43 TL, borç 123.456,78 TL.
const TUTAR_IZLERI = ["98765", "98.765", "9876543", "123456", "123.456", "12345678", "98765,43", "123456,78"];

function vapidUret() {
  const e = createECDH("prime256v1");
  e.generateKeys();
  const ozel = e.getPrivateKey();
  return { acik: b64url(e.getPublicKey()), ozel: b64url(Buffer.concat([Buffer.alloc(32 - ozel.length), ozel])) };
}

function aliciUret() {
  const e = createECDH("prime256v1");
  e.generateKeys();
  return { ecdh: e, p256dh: b64url(e.getPublicKey()), auth: randomBytes(16) };
}

/** RFC 8291 (aes128gcm) çözümü: web-push.ts'in ürettiği baytlar, tarayıcının yaptığı gibi açılır. */
function coz(govde, alici) {
  const tuz = govde.subarray(0, 16);
  const kimlikUzunlugu = govde[20];
  const sunucuAcik = govde.subarray(21, 21 + kimlikUzunlugu);
  const sifreli = govde.subarray(21 + kimlikUzunlugu);
  const ortak = alici.ecdh.computeSecret(sunucuAcik);
  const ikm = Buffer.from(hkdfSync("sha256", ortak, alici.auth, Buffer.concat([Buffer.from("WebPush: info\0"), alici.ecdh.getPublicKey(), sunucuAcik]), 32));
  const cek = Buffer.from(hkdfSync("sha256", ikm, tuz, Buffer.from("Content-Encoding: aes128gcm\0"), 16));
  const nonce = Buffer.from(hkdfSync("sha256", ikm, tuz, Buffer.from("Content-Encoding: nonce\0"), 12));
  const d = createDecipheriv("aes-128-gcm", cek, nonce);
  d.setAuthTag(sifreli.subarray(sifreli.length - 16));
  const acik = Buffer.concat([d.update(sifreli.subarray(0, sifreli.length - 16)), d.final()]);
  assert.equal(acik[acik.length - 1], 2, "son kayıt ayırıcısı");
  return acik.subarray(0, acik.length - 1).toString("utf8");
}

/** Gerçek bir push servisi yerine: gelen istekleri toplar, istenen durumla yanıtlar. */
function sahtePushSunucusu() {
  const gelen = [];
  let yanitDurumu = 201;
  const sunucu = createServer((istek, yanit) => {
    const parcalar = [];
    istek.on("data", (c) => parcalar.push(c));
    istek.on("end", () => {
      gelen.push({ yol: istek.url, baslik: istek.headers, govde: Buffer.concat(parcalar) });
      yanit.statusCode = yanitDurumu;
      yanit.end();
    });
  });
  return new Promise((coz) =>
    sunucu.listen(0, "127.0.0.1", () =>
      coz({
        gelen,
        adres: (yol) => `http://127.0.0.1:${sunucu.address().port}${yol}`,
        durumAyarla: (d) => {
          yanitDurumu = d;
        },
        kapat: () => {
          sunucu.closeAllConnections();
          return new Promise((r) => sunucu.close(r));
        }
      })
    )
  );
}

const ORNEK_HESAP_SQL = "INSERT INTO hesaplar (id, ad, tur, limit_kurus, kesim_gunu, son_odeme_gunu, sira, aktif) VALUES (1, ?, 'kart', ?, 9, 20, 1, ?)";
const ORNEK_DURUM_SQL =
  "INSERT INTO durum_kayitlari (hesap_id, tarih, ay, borc_kurus, ekstre_kurus, son_odeme, olusturuldu) VALUES (1, ?, ?, ?, ?, ?, '2026-11-10T08:00:00Z')";

/** Bir kullanıcı + bir kart (borcu ve ekstresi sızıntı taramasına uygun rakamlarda). */
function tohumla(sqlite, { tarih = "2026-11-10", sonOdeme = "2026-11-20", aktif = 1 } = {}) {
  sqlite.prepare("INSERT OR IGNORE INTO kullanicilar (id, kullanici_adi, sifre, olusturuldu) VALUES (1, 'deneme', ?, '2026-11-01T00:00:00Z')").run(sifreKaydi("deneme-sifresi-123"));
  sqlite.prepare(ORNEK_HESAP_SQL).run(KART_ADI, TL(500_000), aktif);
  sqlite.prepare(ORNEK_DURUM_SQL).run(tarih, tarih.slice(0, 7), 12_345_678, 9_876_543, sonOdeme);
}

/** Testte hızlı olsun diye 1000 tur; worker 1..100.000 arası her turu kabul eder. */
function sifreKaydi(sifre) {
  const tuz = randomBytes(16);
  return `pbkdf2-sha256$1000$${tuz.toString("base64")}$${pbkdf2Sync(sifre, tuz, 1000, 32, "sha256").toString("base64")}`;
}

function aboneEkle(sqlite, endpoint, alici) {
  sqlite
    .prepare("INSERT INTO bildirim_abonelikleri (kullanici_id, endpoint, p256dh, auth, cihaz, olusturuldu, guncellendi) VALUES (1, ?, ?, ?, 'test', '2026-11-01T00:00:00Z', '2026-11-01T00:00:00Z')")
    .run(endpoint, alici.p256dh, b64url(alici.auth));
}

const BORC_0003 = ["0001_baslangic.sql", "0002_islem_kaynak.sql", "0003_duzenli_gelir.sql"];
const BORC_0004 = [...BORC_0003, "0004_bildirim.sql"];

const bildirimModulu = await paketle("worker/borc-bildirim.ts", gecici, "borc-bildirim");
const borcModulu = await paketle("worker/borc.ts", gecici, "borc");
const indeksModulu = await paketle("worker/index.ts", gecici, "indeks");
const { borcHatirlatmalari, hatirlatmaYuku } = bildirimModulu;

const VAPID = vapidUret();
const ENV_ANAHTARLI = (db) => ({ BORC_DB: db, BALIM_VAPID_ACIK: VAPID.acik, BALIM_VAPID_OZEL: VAPID.ozel });
const saat = (iso) => new Date(iso);
const sayac = (sqlite, tablo) => sqlite.prepare(`SELECT COUNT(*) AS n FROM ${tablo}`).get().n;

/* ── 2. Bildirim metni ve gizlilik ────────────────────────────────────── */

test("bildirim metni: yalnızca sayı; boşsa bildirim yok", () => {
  assert.equal(hatirlatmaYuku(0, 0), null);
  assert.equal(hatirlatmaYuku(0, 2).govde, "Yarın 2 kartın son ödeme günü.");
  assert.equal(hatirlatmaYuku(1, 0).govde, "Bugün 1 kartın son ödeme günü.");
  assert.equal(hatirlatmaYuku(1, 2).govde, "Bugün 1, yarın 2 kartın son ödeme günü.");
  const y = hatirlatmaYuku(3, 4);
  assert.equal(y.adres, "/borc/#takvim", "dokununca takvim açılır");
  assert.ok(y.adres.startsWith("/borc/"));
  assert.deepEqual(Object.keys(y).sort(), ["adres", "baslik", "etiket", "govde"], "gövdede başka alan yok");
});

test("gizlilik: şifresi çözülmüş bildirimde tutar da kart adı da yok (gerçek şifreleme, sahte push servisi)", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite);
  const sunucu = await sahtePushSunucusu();
  const alici = aliciUret();
  aboneEkle(sqlite, sunucu.adres("/push/1"), alici);
  try {
    const sonuc = await borcHatirlatmalari(ENV_ANAHTARLI(db), saat("2026-11-19T06:00:00Z"));
    assert.equal(sonuc, "gonderildi");
    assert.equal(sunucu.gelen.length, 1);

    const ham = coz(sunucu.gelen[0].govde, alici);
    const yuk = JSON.parse(ham);
    assert.equal(yuk.govde, "Yarın 1 kartın son ödeme günü.");
    assert.equal(yuk.adres, "/borc/#takvim");
    for (const iz of [...TUTAR_IZLERI, KART_ADI, "Gizli", "TL", "₺"]) assert.ok(!ham.includes(iz), `bildirimde "${iz}" geçmemeli: ${ham}`);

    const baslik = sunucu.gelen[0].baslik;
    assert.match(baslik.authorization, /^vapid t=.+, k=.+$/, "VAPID başlığı");
    assert.ok(baslik.authorization.includes(`k=${VAPID.acik}`));
    assert.equal(baslik["content-encoding"], "aes128gcm");
  } finally {
    await sunucu.kapat();
  }
});

/* ── 3. Cron: gün başına bir kez, İstanbul günü, hata durumları ───────── */

test("cron: yarın ve bugün ayrı günlerde bir kez; aynı gün yeniden çalışırsa tekrar göndermez; olay yoksa gönderilmez", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite);
  const sunucu = await sahtePushSunucusu();
  aboneEkle(sqlite, sunucu.adres("/push/1"), aliciUret());
  const env = ENV_ANAHTARLI(db);
  const gonderilen = [];
  const gonder = async (hedef, yuk) => {
    gonderilen.push(yuk.govde);
    return { ok: true };
  };
  try {
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-18T06:00:00Z"), gonder), "bugun-yok", "iki gün önce");
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-19T06:00:00Z"), gonder), "gonderildi");
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-19T06:00:00Z"), gonder), "zaten-gonderildi", "aynı gün ikinci çalışma");
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-19T09:30:00Z"), gonder), "zaten-gonderildi", "aynı günün başka saati");
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-20T06:00:00Z"), gonder), "gonderildi", "ertesi gün: bugün son gün");
    assert.equal(await borcHatirlatmalari(env, saat("2026-11-21T06:00:00Z"), gonder), "bugun-yok", "tarih geçti");
    assert.deepEqual(gonderilen, ["Yarın 1 kartın son ödeme günü.", "Bugün 1 kartın son ödeme günü."]);
    assert.equal(sunucu.gelen.length, 0, "enjekte edilen gönderici kullanıldı, ağa çıkılmadı");
  } finally {
    await sunucu.kapat();
  }
});

test("cron: gün İstanbul takvimine göre (UTC gece yarısından önce bile ertesi gün sayılır)", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite);
  aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret());
  const gonderilen = [];
  const gonder = async (hedef, yuk) => (gonderilen.push(yuk.govde), { ok: true });
  // 19 Kasım 21:30 UTC = 20 Kasım 00:30 İstanbul → bugün 20 Kasım: "Bugün 1".
  assert.equal(await borcHatirlatmalari(ENV_ANAHTARLI(db), saat("2026-11-19T21:30:00Z"), gonder), "gonderildi");
  assert.deepEqual(gonderilen, ["Bugün 1 kartın son ödeme günü."]);
  assert.equal(sqlite.prepare("SELECT anahtar FROM bildirim_gonderimleri").get().anahtar, "son-odeme:2026-11-20");
});

test("cron: geçici hata günlük kaydı bırakmaz (yeniden denenebilir); kalıcı hata (404/410) aboneliği siler", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite);
  aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret());
  aboneEkle(sqlite, "https://updates.push.services.mozilla.com/b", aliciUret());
  const env = ENV_ANAHTARLI(db);
  const simdi = saat("2026-11-19T06:00:00Z");

  const gecici503 = async () => ({ ok: false, kalici: false, durum: 503, hata: "x" });
  assert.equal(await borcHatirlatmalari(env, simdi, gecici503), "gonderilemedi");
  assert.equal(sayac(sqlite, "bildirim_gonderimleri"), 0, "kimseye ulaşmadı: gün kaydı geri alınır");
  assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 2, "geçici hata aboneliği silmez");

  // Biri gitmiş (410), biri ulaşmış: gitmiş olan silinir, gün kaydı kalır.
  const karisik = async (hedef) => (hedef.endpoint.includes("fcm") ? { ok: false, kalici: true, durum: 410, hata: "gone" } : { ok: true });
  assert.equal(await borcHatirlatmalari(env, simdi, karisik), "gonderildi");
  assert.deepEqual(sqlite.prepare("SELECT endpoint FROM bildirim_abonelikleri").all().map((s) => s.endpoint), ["https://updates.push.services.mozilla.com/b"]);
  assert.equal(await borcHatirlatmalari(env, simdi, karisik), "zaten-gonderildi");
});

test("cron: kapalı durumlar sessiz — anahtar yok, abone yok; günlük kaydı açılmaz, hiçbir şey gönderilmez", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite);
  const simdi = saat("2026-11-19T06:00:00Z");
  let cagri = 0;
  const gonder = async () => (cagri++, { ok: true });

  assert.equal(await borcHatirlatmalari({ BORC_DB: db }, simdi, gonder), "kapali", "VAPID anahtarı yok");
  assert.equal(await borcHatirlatmalari({}, simdi, gonder), "kapali", "BORC_DB bağlı değil");
  assert.equal(await borcHatirlatmalari(ENV_ANAHTARLI(db), simdi, gonder), "abone-yok", "abone yok");
  assert.equal(cagri, 0);
  assert.equal(sayac(sqlite, "bildirim_gonderimleri"), 0);

  // Yalnızca BORC_VAPID_* (Balım anahtarı olmadan) da yeter ve öncelikli.
  aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret());
  const ozel = vapidUret();
  const gorulen = [];
  const kaydedici = async (hedef, yuk, anahtarlar) => (gorulen.push(anahtarlar.acik), { ok: true });
  assert.equal(await borcHatirlatmalari({ BORC_DB: db, BORC_VAPID_ACIK: ozel.acik, BORC_VAPID_OZEL: ozel.ozel }, simdi, kaydedici), "gonderildi");
  sqlite.exec("DELETE FROM bildirim_gonderimleri");
  assert.equal(await borcHatirlatmalari({ ...ENV_ANAHTARLI(db), BORC_VAPID_ACIK: ozel.acik, BORC_VAPID_OZEL: ozel.ozel }, simdi, kaydedici), "gonderildi");
  assert.deepEqual(gorulen, [ozel.acik, ozel.acik], "BORC_VAPID_* varsa Balım anahtarı kullanılmaz");
});

test("cron: pasif hesap ve eski günlük kayıtları — pasif kart hatırlatılmaz, 60 günden eski kayıt temizlenir", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  tohumla(sqlite, { aktif: 0 });
  aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret());
  sqlite.prepare("INSERT INTO bildirim_gonderimleri (anahtar, gonderildi) VALUES ('son-odeme:2026-08-01', '2026-08-01T06:00:00Z')").run();
  const gonder = async () => ({ ok: true });
  assert.equal(await borcHatirlatmalari(ENV_ANAHTARLI(db), saat("2026-11-19T06:00:00Z"), gonder), "bugun-yok", "pasif hesap");
  assert.equal(sayac(sqlite, "bildirim_gonderimleri"), 0, "eski kayıt silindi");
});

test("migration 0004: idempotent (iki kez uygulanır), 0001-0003'ün üstüne eklenir, kullanıcı silinince abonelik gider", () => {
  const { sqlite } = veritabani("borc", BORC_0004);
  const m = readFileSync(join(kok, "migrations/borc/0004_bildirim.sql"), "utf8");
  sqlite.exec(m);
  sqlite.exec(m);
  tohumla(sqlite);
  aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret());
  assert.throws(() => aboneEkle(sqlite, "https://fcm.googleapis.com/fcm/send/a", aliciUret()), /UNIQUE/, "aynı cihaz iki satır olmaz");
  sqlite.exec("DELETE FROM kullanicilar WHERE id = 1");
  assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 0);
  assert.ok(!/(DROP|DELETE FROM|UPDATE )/i.test(m.replace(/--.*$/gm, "")), "migration yalnızca ekler, mevcut veriye dokunmaz");
});

/* ── 3b. Abonelik uçları (/api/borc/bildirim) ─────────────────────────── */

async function apiKur(dosyalar, vapid = true) {
  const { sqlite, db } = veritabani("borc", dosyalar);
  tohumla(sqlite);
  const env = vapid ? ENV_ANAHTARLI(db) : { BORC_DB: db };
  const kisi = { cerez: null };
  async function istek(yol, { yontem = "GET", govde, cerez = kisi.cerez, adres = "https://test.local" } = {}) {
    const headers = {};
    if (cerez) headers.cookie = cerez;
    if (govde !== undefined) headers["content-type"] = "application/json";
    const y = await borcModulu.borcApi(new Request(`${adres}/api/borc/${yol}`, { method: yontem, headers, body: govde === undefined ? undefined : JSON.stringify(govde) }), env, `/api/borc/${yol}`);
    const metin = await y.text();
    let json = null;
    try {
      json = JSON.parse(metin);
    } catch {
      // JSON değil
    }
    return { durum: y.status, json, metin, yanit: y };
  }
  const giris = await istek("giris", { yontem: "POST", govde: { kullaniciAdi: "deneme", sifre: "deneme-sifresi-123" }, cerez: null });
  assert.equal(giris.durum, 200, giris.metin);
  kisi.cerez = giris.yanit.headers.get("set-cookie").split(";")[0];
  return { sqlite, db, env, istek, kisi };
}

const gecerliAbonelik = (endpoint, alici = aliciUret()) => ({ endpoint, keys: { p256dh: alici.p256dh, auth: b64url(alici.auth) } });

test("abonelik uçları: oturum olmadan hiçbiri açılmaz; çapraz kaynak yazma reddedilir", async () => {
  const { istek } = await apiKur(BORC_0004);
  for (const [yol, yontem] of [["bildirim/durum", "POST"], ["bildirim", "PUT"], ["bildirim", "DELETE"], ["bildirim/deneme", "POST"]]) {
    const y = await istek(yol, { yontem, govde: {}, cerez: null });
    assert.equal(y.durum, 401, `${yontem} ${yol}`);
    assert.ok(!y.metin.includes("acikAnahtar"), "oturumsuz yanıtta hiçbir şey sızmaz");
  }
  const capraz = await borcModulu.borcApi(
    new Request("https://test.local/api/borc/bildirim", { method: "PUT", headers: { "content-type": "application/json", origin: "https://kotu.example", cookie: "borc_oturum=x" }, body: "{}" }),
    ENV_ANAHTARLI(veritabani("borc", BORC_0004).db),
    "/api/borc/bildirim"
  );
  assert.equal(capraz.status, 403);
});

test("abonelik uçları: kaydet / durum / kapat; aynı cihaz tek satır; tanınmayan servis ve bozuk anahtar reddedilir", async () => {
  const { sqlite, istek } = await apiKur(BORC_0004);
  const uc = "https://fcm.googleapis.com/fcm/send/abc";

  let d = await istek("bildirim/durum", { yontem: "POST", govde: { endpoint: uc } });
  assert.equal(d.durum, 200);
  assert.deepEqual({ ...d.json, acikAnahtar: undefined }, { ok: true, hazir: true, acikAnahtar: undefined, kayitli: false });
  assert.equal(d.json.acikAnahtar, VAPID.acik, "tarayıcı abone olurken bu anahtarı ister");
  assert.ok(!JSON.stringify(d.json).includes(VAPID.ozel), "özel anahtar asla dönmez");

  assert.equal((await istek("bildirim", { yontem: "PUT", govde: { abonelik: gecerliAbonelik(uc) } })).durum, 200);
  assert.equal((await istek("bildirim", { yontem: "PUT", govde: { abonelik: gecerliAbonelik(uc) } })).durum, 200);
  assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 1, "aynı cihaz iki kez yazılınca tek satır");
  assert.equal(sqlite.prepare("SELECT kullanici_id FROM bildirim_abonelikleri").get().kullanici_id, 1);

  d = await istek("bildirim/durum", { yontem: "POST", govde: { endpoint: uc } });
  assert.equal(d.json.kayitli, true);
  assert.equal((await istek("bildirim/durum", { yontem: "POST", govde: { endpoint: "https://fcm.googleapis.com/fcm/send/baska" } })).json.kayitli, false);

  for (const kotu of [
    gecerliAbonelik("https://kotu.example/abc"),
    gecerliAbonelik("http://fcm.googleapis.com/abc"),
    gecerliAbonelik("https://fcm.googleapis.com.kotu.example/abc"),
    gecerliAbonelik("http://127.0.0.1:9/abc"),
    { endpoint: uc, keys: { p256dh: "kisa", auth: "kisa" } },
    { endpoint: "", keys: {} },
    null
  ]) {
    const y = await istek("bildirim", { yontem: "PUT", govde: { abonelik: kotu } });
    assert.equal(y.durum, 400, JSON.stringify(kotu));
  }
  assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 1, "reddedilenler yazılmadı");

  assert.equal((await istek("bildirim", { yontem: "DELETE", govde: { endpoint: uc } })).durum, 200);
  assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 0);
});

test("abonelik uçları: deneme bildirimi cihaza ulaşır (şifresi çözülür); servis 410 derse kayıt silinir", async () => {
  const { sqlite, istek } = await apiKur(BORC_0004);
  const sunucu = await sahtePushSunucusu();
  const alici = aliciUret();
  const uc = sunucu.adres("/push/deneme");
  try {
    // 127.0.0.1 uçları yalnızca localhost'a gelen istekte kabul edilir (wrangler dev denemesi).
    assert.equal((await istek("bildirim", { yontem: "PUT", govde: { abonelik: gecerliAbonelik(uc, alici) }, adres: "http://localhost" })).durum, 200);

    let d = await istek("bildirim/deneme", { yontem: "POST", govde: { endpoint: uc } });
    assert.equal(d.durum, 200, d.metin);
    assert.equal(sunucu.gelen.length, 1);
    const yuk = JSON.parse(coz(sunucu.gelen[0].govde, alici));
    assert.equal(yuk.govde, "Hatırlatmalar bu cihazda çalışıyor.");
    assert.equal(yuk.adres, "/borc/#takvim");

    d = await istek("bildirim/deneme", { yontem: "POST", govde: { endpoint: "https://fcm.googleapis.com/fcm/send/yok" } });
    assert.equal(d.durum, 404, "kayıtlı olmayan cihaza gönderilmez");

    sunucu.durumAyarla(410);
    d = await istek("bildirim/deneme", { yontem: "POST", govde: { endpoint: uc } });
    assert.equal(d.durum, 410);
    assert.equal(sayac(sqlite, "bildirim_abonelikleri"), 0, "iptal edilmiş abonelik silindi");
  } finally {
    await sunucu.kapat();
  }
});

test("anahtar yokken: durum 'hazır değil' der, kayıt/deneme 503; tablolar yine çalışır", async () => {
  const { istek } = await apiKur(BORC_0004, false);
  const d = await istek("bildirim/durum", { yontem: "POST", govde: {} });
  assert.equal(d.durum, 200);
  assert.deepEqual(d.json, { ok: true, hazir: false, sebep: "anahtar", acikAnahtar: null, kayitli: false });
  assert.equal((await istek("bildirim", { yontem: "PUT", govde: { abonelik: gecerliAbonelik("https://fcm.googleapis.com/fcm/send/abc") } })).durum, 503);
  assert.equal((await istek("bildirim/deneme", { yontem: "POST", govde: { endpoint: "https://fcm.googleapis.com/fcm/send/abc" } })).durum, 503);
  assert.equal((await istek("veri")).durum, 200, "borç verisi etkilenmez");
});

test("0004 uygulanmamış veritabanı: Worker ÇÖKMEZ — durum 'hazır değil', yazma 503, cron sessiz, diğer uçlar çalışır", async () => {
  const { istek, env } = await apiKur(BORC_0003);
  const d = await istek("bildirim/durum", { yontem: "POST", govde: { endpoint: "https://fcm.googleapis.com/fcm/send/abc" } });
  assert.equal(d.durum, 200, d.metin);
  assert.equal(d.json.hazir, false);
  assert.equal(d.json.sebep, "tablo");
  assert.equal(d.json.acikAnahtar, null, "hazır değilken tarayıcıya abone olma anahtarı verilmez");

  for (const [yol, yontem, govde] of [
    ["bildirim", "PUT", { abonelik: gecerliAbonelik("https://fcm.googleapis.com/fcm/send/abc") }],
    ["bildirim", "DELETE", { endpoint: "https://fcm.googleapis.com/fcm/send/abc" }],
    ["bildirim/deneme", "POST", { endpoint: "https://fcm.googleapis.com/fcm/send/abc" }]
  ]) {
    const y = await istek(yol, { yontem, govde });
    assert.equal(y.durum, 503, `${yontem} ${yol}: ${y.metin}`);
    assert.match(y.json.hata, /Hatırlatma/);
  }

  let cagri = 0;
  assert.equal(await borcHatirlatmalari(env, saat("2026-11-19T06:00:00Z"), async () => (cagri++, { ok: true })), "kapali");
  assert.equal(cagri, 0);

  assert.equal((await istek("veri")).durum, 200, "borç takibinin geri kalanı bu yüzden bozulmaz");
});

/* ── 3c. Zamanlanmış görev: Balım'dan bağımsız ────────────────────────── */

test("scheduled: Balım hatırlatması patlasa bile /borc hatırlatması kendi yolunda çalışır", async () => {
  const { sqlite, db } = veritabani("borc", BORC_0004);
  const bugun = istanbulBugun();
  tohumla(sqlite, { tarih: gunEkle(bugun, -3), sonOdeme: gunEkle(bugun, 1) });
  const sunucu = await sahtePushSunucusu();
  aboneEkle(sqlite, sunucu.adres("/push/1"), aliciUret());
  const sozler = [];
  const ctx = { waitUntil: (p) => sozler.push(p) };
  try {
    // BALIM_DB bağlı değil ama Balım anahtarı var: Balım tarafı atılan bir hatayla biter.
    await indeksModulu.default.scheduled({ cron: "0 6 * * *", scheduledTime: Date.now() }, ENV_ANAHTARLI(db), ctx);
    const sonuclar = await Promise.allSettled(sozler);
    assert.equal(sozler.length, 2, "iki bağımsız iş");
    assert.ok(sonuclar.some((s) => s.status === "rejected"), "Balım tarafı bu ortamda hata verir (beklenen)");
    assert.equal(sunucu.gelen.length, 1, "/borc hatırlatması yine de gönderildi");
    assert.ok(sonuclar.filter((s) => s.status === "rejected").length === 1, "/borc işi hata atmadı");
  } finally {
    await sunucu.kapat();
  }
});

test("scheduled: 0004 yok ve BORC_DB yok iken hiçbir şey atılmaz", async () => {
  const eksikTablo = veritabani("borc", BORC_0003);
  // BORC_VAPID_* ile: Balım tarafı (kendi anahtarı yok) erken çıkar, yalnızca /borc'un eksik tabloya çarpması denenir.
  const yalnizBorc = { BORC_DB: eksikTablo.db, BORC_VAPID_ACIK: VAPID.acik, BORC_VAPID_OZEL: VAPID.ozel };
  for (const env of [yalnizBorc, { BALIM_VAPID_ACIK: undefined }, {}]) {
    const sozler = [];
    await indeksModulu.default.scheduled({ cron: "0 6 * * *", scheduledTime: Date.now() }, env, { waitUntil: (p) => sozler.push(p) });
    const sonuclar = await Promise.allSettled(sozler);
    assert.ok(sonuclar.every((s) => s.status === "fulfilled"), JSON.stringify(env && Object.keys(env)));
  }
});

/* ── 4. Statik dosyalar ve Balım'la karışmama ─────────────────────────── */

test("/borc/sw.js: önbellek yok, fetch dinlenmez; bildirime dokununca yalnızca /borc/ altı açılır; yalnız kendi API'sine gider", () => {
  const sw = oku("public/borc/sw.js");
  const kod = sw.replace(/^\s*\/\/.*$/gm, "");
  assert.ok(!/addEventListener\(\s*["']fetch["']/.test(kod), "fetch olayı dinlenmez");
  assert.ok(!/\bcaches\b/.test(kod), "Cache API kullanılmaz");
  assert.ok(/startsWith\("\/borc\/"\)/.test(kod), "bildirim adresi /borc/ ile sınırlı");
  assert.ok(kod.includes('"push"') && kod.includes('"notificationclick"') && kod.includes('"pushsubscriptionchange"'));
  for (const m of kod.matchAll(/["'](\/api\/[^"']*)["']/g)) assert.equal(m[1], "/api/borc/bildirim", "yalnızca kendi abonelik ucu");
  assert.ok(!kod.includes("/balim"), "Balım'a dair hiçbir yol yok");
  // Dokunulan yazıda tutar sızdıracak bir sabit yok; yük sunucudan gelir ve yedek metin sayısızdır.
  assert.ok(!/\d{3,}/.test(kod.replace(/\b(192|96)\b/g, "")), "sw'de sayısal sabit (tutar) yok");
});

test("kapsam tutarlı: manifest, kayıt ve SW dosyası aynı /borc/ kapsamında; Balım'ın SW'si ayrı kapsamda", () => {
  const manifest = JSON.parse(oku("public/borc/manifest.webmanifest"));
  assert.equal(manifest.scope, "/borc/");
  assert.equal(manifest.start_url, "/borc/");
  const istemci = oku("app/borc/bildirim.tsx");
  assert.ok(istemci.includes('const SW_ADRESI = "/borc/sw.js";') && istemci.includes('const SW_KAPSAMI = "/borc/";'), "sabitler: /borc/sw.js, kapsam /borc/");
  assert.ok(istemci.includes("register(SW_ADRESI, { scope: SW_KAPSAMI })"), "kayıt bu sabitlerle yapılır");
  // /borc/* kuralı (sw.js de buna girer): sayfa gibi sw.js de önbelleğe alınmaz, tarayıcı her seferinde yenisini sorar.
  const basliklar = oku("public/_headers").replace(/\r/g, "");
  assert.ok(/^\/borc\/\*\n(  .*\n)*?  Cache-Control: no-store$/m.test(basliklar), "/borc/* → Cache-Control: no-store");
  assert.ok(oku("public/balim/sw.js").includes('"/balim/"'), "Balım'ın SW'si kendi kapsamında");
  assert.ok(!oku("public/balim/sw.js").includes("/borc"), "Balım'ın SW'sine /borc karışmadı");
});

test("Balım'la karışmama: yeni worker dosyası Balım'ı içe aktarmaz, Balım tablosuna/yoluna dokunmaz; ortak panel bildirim kodu taşımaz", () => {
  const k = oku("worker/borc-bildirim.ts").replace(/^\s*(\/\/|\*|\/\*).*$/gm, "");
  assert.ok(!/from\s+["']\.\/balim["']/.test(k), "balim.ts içe aktarılmaz");
  assert.ok(!k.includes("BALIM_DB"), "Balım veritabanı kullanılmaz");
  assert.ok(!k.includes("/api/balim"), "Balım API yolu yok");
  assert.ok(!oku("app/borc/bildirim.tsx").includes("/api/balim"), "istemci Balım API'sini çağırmaz");
  const hesapMetni = oku("app/borc/panel.tsx") + oku("app/borc/ayarlar.tsx");
  assert.ok(!hesapMetni.includes("bildirim"), "Balım › Borçlar'ın da kullandığı ortak panel/ayarlar bildirim kodu taşımaz");
});

test("arayüz: zil bileşeni sunucuda çökmeden çizilir (kart kapalı); yalnızca kişisel panelin başlığına girer", async () => {
  // Tek paket içinde react + react-dom/server + bileşen: aynı React kopyası (hook'lar çalışsın).
  const giris = join(gecici, "ui-giris.tsx");
  writeFileSync(
    giris,
    `import { createElement } from "react";
import { renderToString } from "react-dom/server";
import Hatirlatma from ${JSON.stringify(join(kok, "app/borc/bildirim.tsx"))};
export const html = () => renderToString(createElement(Hatirlatma));`
  );
  const m = await paketle("", gecici, "ui", {
    entryPoints: [giris],
    nodePaths: [join(kok, "node_modules")],
    jsx: "automatic",
    // react-dom'un CJS kodu node yerleşiklerini require ile alır; ESM çıktıda require yok, burada kurulur.
    banner: { js: 'import { createRequire as __kur } from "node:module"; const require = __kur(import.meta.url);' }
  });
  const html = m.html();
  assert.match(html, /class="hatirlatma"/);
  assert.match(html, /aria-label="Son ödeme hatırlatması"/);
  assert.ok(!html.includes("hatirlatma-kart"), "kart kapalı başlar");
  assert.ok(oku("app/borc/uygulama.tsx").includes('import Hatirlatma from "./bildirim";'), "kişisel panelin başlığına girer");
  assert.ok(oku("app/borc/uygulama.tsx").includes("<Hatirlatma />"));
});
