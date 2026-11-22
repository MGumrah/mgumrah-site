// Borç takibi service worker — yalnızca son ödeme hatırlatma bildirimleri için.
//
// Hiçbir şey önbelleğe ALINMIYOR, fetch dinlenmiyor: bu sayfa borç rakamlarını gösteriyor ve rakamlar
// hiçbir yerde (tarayıcı önbelleği, service worker) saklanmamalı; önbellekten gelen eski bir sayfa hiç
// açılmayan bir sayfadan daha zararlı. Tarayıcı push olayını yalnızca bir service worker'a teslim ettiği
// için bu dosya var. Kapsamı /borc/ (kayıt: app/borc/bildirim.tsx); Balım'ın /balim/ kapsamındaki
// service worker'ından bağımsızdır ve onunla hiçbir şey paylaşmaz.
//
// Bildirimin metni sunucudan gelir ve yalnızca sayı taşır (tutar ve kart adı yok: kilit ekranına düşer).

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (olay) => olay.waitUntil(self.clients.claim()));

self.addEventListener("push", (olay) => {
  let veri;
  try {
    veri = olay.data ? olay.data.json() : {};
  } catch {
    // Çözülemese de görünür bir bildirim şart: `userVisibleOnly` sözleşmesini
    // bozan siteden tarayıcı önce uyarıp sonra izni geri alıyor.
    veri = {};
  }

  olay.waitUntil(
    self.registration.showNotification(veri.baslik || "Borç takibi", {
      body: veri.govde || "Yaklaşan bir son ödeme günü var.",
      tag: veri.etiket || undefined,
      // Aynı etiketli yeni bildirim eskisinin yerine geçer; yeni günün hatırlatması yine de titretsin.
      renotify: Boolean(veri.etiket),
      lang: "tr",
      data: { adres: typeof veri.adres === "string" ? veri.adres : "/borc/" }
    })
  );
});

self.addEventListener("notificationclick", (olay) => {
  olay.notification.close();

  // Yalnızca /borc/ altındaki yollar: gövdeyi ele geçiren biri bildirimi
  // başka bir siteye açılan bir tuzağa çeviremesin.
  const ham = olay.notification.data && olay.notification.data.adres;
  const adres = typeof ham === "string" && ham.startsWith("/borc/") ? ham : "/borc/";
  const hedef = new URL(adres, self.location.origin).href;

  olay.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((pencereler) => {
      // Panel zaten açıksa yeni pencere açılmaz: öne alınır ve takvime geçilir.
      const acik = pencereler.find((p) => new URL(p.url).pathname.startsWith("/borc"));
      if (acik) {
        return acik.navigate(hedef).then((p) => (p || acik).focus(), () => acik.focus());
      }
      return self.clients.openWindow(hedef);
    })
  );
});

// Tarayıcı aboneliği kendiliğinden yenilediğinde (anahtar süresi, servis
// değişikliği) sunucudaki kaydı da güncelle; yoksa bildirimler sessizce kesilir.
self.addEventListener("pushsubscriptionchange", (olay) => {
  olay.waitUntil(
    (async () => {
      const eski = olay.oldSubscription;
      const yeni =
        olay.newSubscription ||
        (eski ? await self.registration.pushManager.subscribe(eski.options) : null);
      if (!yeni) return;
      await fetch("/api/borc/bildirim", {
        method: "PUT",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ abonelik: yeni.toJSON() })
      });
      if (eski && eski.endpoint !== yeni.endpoint) {
        await fetch("/api/borc/bildirim", {
          method: "DELETE",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ endpoint: eski.endpoint })
        });
      }
    })().catch(() => undefined)
  );
});
