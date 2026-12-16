// public/_headers içindeki önbellek kurallarının doğru yollara düştüğünü denetler: fotoğraf/PDF/İngilizce
// betikleri uzun süre saklanır; korumalı sayfalar (/borc), servis işçisi ve manifestler eskisi gibi kalır.
// Eşleştirme Cloudflare'in varlık katmanıyla aynı mantıkta (kural "*" noktasından bölünür, ilk eşleşen
// Cache-Control varsayılanı ezer; sonraki eşleşme aynı başlığı ekler). Kuralın Worker'dan (run_worker_first)
// geçen yanıtlara da uygulandığı canlıda doğrulandı: README → "It only works if the Worker runs first".
//   node scripts/statik-baslik-test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const kok = join(dirname(fileURLToPath(import.meta.url)), "..");
const VARSAYILAN = "public, max-age=0, must-revalidate"; // Cloudflare'in statik dosya varsayılanı

const kurallar = [];
let son = null;
for (const ham of readFileSync(join(kok, "public/_headers"), "utf8").split("\n")) {
  const satir = ham.trim();
  if (!satir || satir.startsWith("#")) continue;
  if (satir.startsWith("/")) {
    son = { yol: satir, basliklar: {} };
    assert.ok((satir.match(/\*/g) ?? []).length <= 1, `kuralda en çok bir '*' olur: ${satir}`);
    const kacis = (s) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    son.regex = new RegExp("^" + satir.split("*").map(kacis).join(".*") + "$");
    kurallar.push(son);
  } else {
    assert.ok(son, `başlık bir yol satırından sonra gelmeli: ${satir}`);
    const i = satir.indexOf(":");
    son.basliklar[satir.slice(0, i).trim().toLowerCase()] = satir.slice(i + 1).trim();
  }
}

/** Bir yola uygulanacak Cache-Control (kural yoksa Cloudflare varsayılanı). */
function cacheControl(yol) {
  let sonuc = VARSAYILAN;
  let atandi = false;
  for (const k of kurallar) {
    if (!k.regex.test(yol) || !k.basliklar["cache-control"]) continue;
    sonuc = atandi ? `${sonuc}, ${k.basliklar["cache-control"]}` : k.basliklar["cache-control"];
    atandi = true;
  }
  return sonuc;
}

const HAFTA = "public, max-age=604800, stale-while-revalidate=86400";

test("fotoğraf ve belgeler bir hafta saklanır (ad değişmeden içerik değişirse bayatlama sınırı)", () => {
  for (const yol of [
    "/images/note/1-lg.jpg",
    "/images/civic/5253-sm.jpg",
    "/images/apps/teknosales-ekran.webp",
    "/images/screens/v2/gumrahsaha/home.webp",
    "/belgeler/civic/bakim-2026.pdf"
  ]) {
    assert.equal(cacheControl(yol), HAFTA, yol);
  }
});

test("içerik özetli derleme dosyaları sonsuza dek saklanır", () => {
  assert.equal(cacheControl("/_next/static/chunks/a.js"), "public, max-age=31536000, immutable");
});

test("/merve/ingilizce betikleri kısa, sayfa ve manifest her seferinde doğrulanır", () => {
  assert.equal(cacheControl("/merve/ingilizce/motor.js"), "public, max-age=300");
  assert.equal(cacheControl("/merve/ingilizce/index.html"), VARSAYILAN);
  assert.equal(cacheControl("/merve/ingilizce/manifest.webmanifest"), VARSAYILAN);
});

test("korumalı, servis işçisi ve sayfa yolları etkilenmez", () => {
  assert.equal(cacheControl("/borc/"), "no-store");
  assert.equal(cacheControl("/borc/ikon.svg"), "no-store");
  for (const yol of ["/balim/sw.js", "/balim/manifest.webmanifest", "/balim/logo.png", "/tr/", "/ingilizce/", "/robots.txt"]) {
    assert.equal(cacheControl(yol), VARSAYILAN, yol);
  }
});

test("/images altındaki her yol gerçekten bu kuralın kapsamında (yeni klasör eklense de)", () => {
  assert.equal(cacheControl("/images/yeni-klasor/a/b/c.png"), HAFTA);
});
