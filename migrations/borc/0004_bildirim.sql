-- /borc — son ödeme günü hatırlatması (web push): cihaz abonelikleri ve günlük gönderim kaydı.
--
-- Geriye uyumlu ve tekrar çalıştırılabilir (IF NOT EXISTS): yalnızca iki yeni tablo ekler, mevcut
-- veriye dokunmaz. Bu dosya uygulanmadan Worker ÇÖKMEZ: hatırlatma sessizce kapalı kalır
-- (durum "hazır değil", kayıt uçları 503, günlük cron hiçbir şey yapmaz); asıl borç takibi çalışır.
-- Açmak için, kullanıcının kendi makinesinde:
--   npx.cmd wrangler d1 migrations apply borc --remote
-- Ardından /borc › sağ üstteki zil ile cihaz başına açılır. VAPID anahtarı: BORC_VAPID_ACIK /
-- BORC_VAPID_OZEL secret'ları varsa onlar, yoksa Balım'ın BALIM_VAPID_* çifti kullanılır (yeni
-- anahtar üretmek ŞART DEĞİL; Balım'ınkini yenilemek ise tüm abonelikleri sessizce keser).
--
-- Depo herkese açık: burada gerçek veri yok. Abonelikler tarayıcıdan gelir.

-- Bir kişinin her cihazı ayrı abonelik. endpoint tarayıcının push servisindeki adresi; aynı cihaz
-- yeniden abone olunca satır güncellenir, çoğalmaz. Kullanıcı silinirse abonelikleri de gider.
CREATE TABLE IF NOT EXISTS bildirim_abonelikleri (
  id INTEGER PRIMARY KEY,
  kullanici_id INTEGER NOT NULL REFERENCES kullanicilar (id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  cihaz TEXT NOT NULL DEFAULT '',
  olusturuldu TEXT NOT NULL,
  guncellendi TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS bildirim_abonelikleri_kullanici ON bildirim_abonelikleri (kullanici_id);

-- Günde en çok BİR hatırlatma: anahtar "son-odeme:<İstanbul günü>". Cron aynı gün ikinci kez
-- çalışırsa (elle tetikleme, yeniden deneme) bu satır varsa göndermez. Eski kayıtlar cron'da silinir.
CREATE TABLE IF NOT EXISTS bildirim_gonderimleri (
  anahtar TEXT PRIMARY KEY,
  gonderildi TEXT NOT NULL
);
