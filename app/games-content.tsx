import Link from "next/link";
import type { Locale } from "./locale";
import { links, halkaLinks } from "./site-config";
import { StoreBadge } from "./store-badges";

const copy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gamesTitle: "Oyunlar",
    gamesIntro: "Geliştirdiğim oyunlar.",
    gamesListLabel: "Oyun listesi",
    halkaEyebrow: "Refleks · iPhone ve iPad",
    halkaName: "Halka Rush",
    halkaIconAlt: "Halka Rush oyun simgesi",
    halkaBody:
      "Tek parmakla oynanan hızlı bir refleks oyunu: top iki halka arasında dönerken ekrana dokunup iç ve dış halka arasında geç, kırmızı yaylardan kaç, altınları topla. Çevrimdışı oynanır, hesap gerekmez.",
    halkaPlatform: "iOS · Yayında",
    halkaPreviewLabel: "Tek dokunuşlu refleks",
    halkaPreviewMeta: "iPhone · iPad · Yayında",
    arenaEyebrow: "Tepeden nişancı · iPhone",
    arenaName: "ARENA 2D",
    arenaIconAlt: "ARENA 2D oyun simgesi",
    arenaBody:
      "İki başparmakla oynanan hızlı bir tepeden bakışlı nişancı oyunu: odaları temizle, anahtarı al, kapıdan geç; her beşinci odada seni bir boss bekliyor. Çevrimdışı oynanır, hesap gerekmez.",
    platformsLabel: "Platformlar",
    arenaPlatform: "iOS · Yakında",
    privacyCta: "Gizlilik",
    supportCta: "Destek",
    previewLabel: "Tepeden nişancı",
    previewMeta: "iPhone · Yakında"
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gamesTitle: "Games",
    gamesIntro: "The games I build.",
    gamesListLabel: "Game list",
    halkaEyebrow: "Reflex · iPhone and iPad",
    halkaName: "Halka Rush",
    halkaIconAlt: "Halka Rush game icon",
    halkaBody:
      "A fast one-finger reflex game: your ball circles between two rings; tap to switch between the inner and outer ring, dodge the red arcs and collect gold. Plays offline, no account needed.",
    halkaPlatform: "iOS · Live",
    halkaPreviewLabel: "One-tap reflex",
    halkaPreviewMeta: "iPhone · iPad · Live",
    arenaEyebrow: "Top-down shooter · iPhone",
    arenaName: "ARENA 2D",
    arenaIconAlt: "ARENA 2D game icon",
    arenaBody:
      "A fast twin-stick top-down shooter: clear every room, grab the key and walk through the door, with a boss waiting every fifth room. Plays offline, no account needed.",
    platformsLabel: "Platforms",
    arenaPlatform: "iOS · Soon",
    privacyCta: "Privacy",
    supportCta: "Support",
    previewLabel: "Top-down shooter",
    previewMeta: "iPhone · Soon"
  }
};

export function GamesIndex({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <span>{t.crumbGames}</span>
        </div>
        <h1>{t.gamesTitle}</h1>
        <p className="meta">{t.gamesIntro}</p>
      </header>

      <section className="feat-grid" aria-label={t.gamesListLabel}>
        <article className="feat-card">
          <div className="app-tile">
            <img
              className="app-tile-icon lg"
              src="/images/halka-icon.png"
              alt={t.halkaIconAlt}
              width={512}
              height={512}
            />
            <div className="app-meta">
              <span className="sub">{t.halkaEyebrow}</span>
              <span className="name">{t.halkaName}</span>
            </div>
          </div>
          <p>{t.halkaBody}</p>
          <div className="platform-row" aria-label={t.platformsLabel}>
            <span className="platform-chip live">{t.halkaPlatform}</span>
          </div>
          <div className="actions-row">
            <a className="store-badge-link" href={halkaLinks.appStore}>
              <StoreBadge platform="ios" locale={locale} />
            </a>
            <Link className="btn" href={`/${locale}/games/halka/privacy/`}>
              {t.privacyCta}
            </Link>
            <Link className="btn" href={`/${locale}/games/halka/support/`}>
              {t.supportCta}
            </Link>
          </div>
        </article>

        <aside className="preview-card" aria-hidden="true">
          <div className="grid-bg" />
          <div className="preview-card-inner">
            <img
              src="/images/halka-icon.png"
              alt=""
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
              style={{
                width: "clamp(120px, 45%, 176px)",
                height: "auto",
                filter: "drop-shadow(0 24px 48px rgba(8, 24, 56, 0.22))"
              }}
            />
            <div className="preview-meta">
              <span>{t.halkaPreviewLabel}</span>
              <span>{t.halkaPreviewMeta}</span>
            </div>
          </div>
        </aside>
      </section>

      <section
        className="feat-grid"
        aria-label={t.arenaName}
        style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        <article className="feat-card">
          <div className="app-tile">
            <img
              className="app-tile-icon lg"
              src="/images/arena2d-icon.png"
              alt={t.arenaIconAlt}
              width={512}
              height={512}
            />
            <div className="app-meta">
              <span className="sub">{t.arenaEyebrow}</span>
              <span className="name">{t.arenaName}</span>
            </div>
          </div>
          <p>{t.arenaBody}</p>
          {/* A status indicator, not a link: the game is not on the App Store yet, so there is no store badge to show.
              When it ships, add the badge here and switch the chip to `platform-chip live`. */}
          <div className="platform-row" aria-label={t.platformsLabel}>
            <span className="platform-chip">{t.arenaPlatform}</span>
          </div>
          <div className="actions-row">
            <Link className="btn" href={`/${locale}/games/arena2d/privacy/`}>
              {t.privacyCta}
            </Link>
            <Link className="btn" href={`/${locale}/games/arena2d/support/`}>
              {t.supportCta}
            </Link>
          </div>
        </article>

        <aside className="preview-card" aria-hidden="true">
          <div className="grid-bg" />
          <div className="preview-card-inner">
            <img
              src="/images/arena2d-icon.png"
              alt=""
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
              style={{
                width: "clamp(120px, 45%, 176px)",
                height: "auto",
                filter: "drop-shadow(0 24px 48px rgba(8, 24, 56, 0.22))"
              }}
            />
            <div className="preview-meta">
              <span>{t.previewLabel}</span>
              <span>{t.previewMeta}</span>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

const arena2dCopy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gameName: "ARENA 2D",
    crumbSupport: "Destek",
    supportTitle: "Destek",
    supportTitleIt: "Kanalları",
    supportIntro:
      "ARENA 2D ile ilgili bir sorununuz, öneriniz ya da geri bildiriminiz varsa bize yazın. Sık sorulan soruların yanıtlarını aşağıda bulabilirsiniz.",
    supportSectionLabel: "Destek kanalları",
    supportDeveloper: "Geliştirici",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Yazarken cihaz modelinizi (iPhone), iOS sürümünüzü ve yaşadığınız sorunu kısaca belirtin; mümkünse ekran görüntüsü ekleyin.",
    supportResponse: "Yanıt Süresi",
    supportResponseHeading: "Yanıt süresi",
    supportResponseText: "Talepler iş günleri içinde, genellikle aynı gün değerlendirilir.",
    privacyCta: "Gizlilik",
    supportPrivacyText:
      "ARENA 2D hesap gerektirmez ve ilerlemenizi yalnızca cihazınızda saklar; reklamları Unity LevelPlay ve ona bağlı reklam ağları gösterir, satın alımları Apple işler. Ayrıntılar için gizlilik sayfasına bakın.",
    faqHeading: "Sık sorulan sorular",
    faq: [
      {
        q: "Oynamak için hesap açmam gerekir mi? İnternetsiz oynayabilir miyim?",
        a: "Hayır. ARENA 2D’de hesap, kayıt ya da giriş yoktur; indirip hemen oynayabilirsiniz. Oyun tamamen çevrimdışı oynanır; internet yalnızca isteğe bağlı reklam videoları ve satın alımlar için gerekir."
      },
      {
        q: "Oyun nasıl oynanır?",
        a: "Sol alttaki çubuğu sürükleyerek hareket edin. Sağ alttaki NİŞAN çubuğunu ittiğiniz yöne nişan alır ve çubuğu tuttuğunuz sürece ateş edersiniz; bıraktığınızda ateş durur. Yakındaki bir düşmana nişan alırsanız bıçak otomatik vurur. Daha kolay oynamak isterseniz Ayarlar’da NİŞAN’ı OTOMATİK yapın: ATEŞ tuşunu basılı tutun, nişanı oyun alır. KAÇ tuşuna dokunarak kurşunların arasından sıyrılın: atılırken vurulmazsınız. Odadaki düşmanları vurun; birinin düşürdüğü anahtarı alınca üstteki kapı açılır ve bir sonraki odaya geçersiniz. Her beşinci odada bir boss sizi bekler; boss’tan sonraki oda düşmansızdır ve yerde ikmal bulunur. Diken ve lavdan uzak durun; çukur anında öldürür. İki silah arasında geçiş yapabilir, el bombası ya da duman bombası atabilirsiniz; dumanda düşmanlar sizi göremez. Rehber ilk açılışta gösterilir; ana menüdeki NASIL OYNANIR düğmesiyle istediğiniz zaman yeniden açabilirsiniz."
      },
      {
        q: "Altın ne işe yarar? Nasıl kazanılır?",
        a: "Altın, ana menüdeki GELİŞTİRMELER ekranında kalıcı geliştirmelere harcanır: SİLAH, ZIRH ve STAT sekmelerinde silahlarınızı, zırhınızı ve özelliklerinizi (en çok can, hasar, ateş hızı, kritik, can çalma ve dahası) geliştirirsiniz; KARAKTER sekmesinde asker görünümleri vardır. Altını oynarak (koşu sırasında topladığınız para), günlük görevler ve başarımlarla, günlük ödülle ya da isteğe bağlı video izleyerek kazanırsınız. İsterseniz mağazadan da alabilirsiniz, ama gerekli değildir: tüm geliştirmeler oynayarak da kazanılabilir."
      },
      {
        q: "İlerlemem nerede saklanıyor? Uygulamayı silersem ya da yeni telefona geçersem ne olur?",
        a: "Altınınız, geliştirmeleriniz, açtığınız görünümler, rekorlarınız, görev ve başarımlarınız ile ayarlarınız yalnızca cihazınızda saklanır; bir hesaba ya da sunucuya bağlı değildir. Uygulamayı silerseniz bu veriler de silinir ve cihaz yedeğinden geri yükleme dışında geri getirilemez. İlerlemeyi bir cihazdan diğerine aktaran bir düğme yoktur: yeni telefonu eski telefonunuzun yedeğinden (iCloud ya da bilgisayar) kurarsanız, uygulamanın verileri yedeğe dahil edildiği ölçüde ilerlemeniz de gelebilir; bunu garanti edemeyiz. Uygulamayı yeni telefona sıfırdan indirirseniz ilerleme gelmez; yalnızca satın aldığınız kalıcı ürünler “Satın alımları geri yükle” ile geri alınır (aşağıya bakın)."
      },
      {
        q: "Canım bitince nasıl devam ederim?",
        a: "Canınız bitince koşu başına bir kez “DEVAM ET?” teklifi çıkar ve karar vermeniz için 7 saniye sayar: kısa bir ödüllü video izlerseniz kaldığınız yerden devam edersiniz; canlanınca 3 saniye dokunulmaz olursunuz ve çevrenizdeki düşmanlar hasar alır. “HAYIR, BİTİR”e dokunursanız ya da süre dolarsa koşu biter. “Reklamsız”ı satın aldıysanız devam etmek ücretsizdir ve video gerekmez. Reklam hazır değilse (örneğin internet yokken ya da reklam desteğini kapattıysanız) teklif hiç görünmez."
      },
      {
        q: "Günlük ödül nasıl çalışır?",
        a: "Günlük ödül 7 günlük bir zincirdir ve her gün büyür: 50, 75, 100, 150, 200, 300 ve 500 altın. Ödülü ana menüdeki günlük ödül şeridine ya da MAĞAZA’nın BEDAVA bölümündeki GÜNLÜK ÖDÜL kartına dokunarak alırsınız; kısa bir video izlerseniz o günün ödülünü ikiye katlayabilirsiniz (×2). Gün, telefonunuzun yerel saatine göre gece yarısı yenilenir. Bir günü atlarsanız zincir 1. günden yeniden başlar; 7. günden sonra da başa döner."
      },
      {
        q: "Neden reklam görüyorum? Reklamlar nasıl çalışıyor?",
        a: "ARENA 2D ücretsizdir ve reklamlarla desteklenir; reklamları Unity LevelPlay ve ona bağlı reklam ağları gösterir. Ödüllü videolar isteğe bağlıdır: yalnızca bir düğmeye (ör. “VİDEO İZLE VE DEVAM ET”) dokunursanız açılır ve karşılığında canlanıp devam etme, oyun bitince kazandığınız altını ikiye katlama (×2), mağazada bedava altın (video başına 60 altın, günde en çok 3 video) ya da günlük ödülü ikiye katlama verir. Koşular arasında, “TEKRAR OYNA” ya da “ANA MENÜ”ye dokunduğunuzda seyrek olarak tam ekran bir reklam çıkabilir: ilk iki koşuda hiç çıkmaz, sonrasında en çok üç koşuda bir ve en az iki dakika arayla gösterilir; oyun sırasında hiçbir zaman reklam gösterilmez. İnternet yokken ya da reklam hazır değilken ödüllü video düğmeleri görünmez ve oyun etkilenmez. Zorunlu reklamları “Reklamsız” satın alımıyla kapatabilirsiniz."
      },
      {
        q: "Sesi, titreşimi ya da dili nasıl değiştiririm?",
        a: "Ana menüde (ya da oyun içindeki duraklatma menüsünde) AYARLAR’a dokunun. MÜZİK ve SES EFEKTLERİ çubuklarını sürükleyerek seviyeyi ayarlayın; çubuğu en sola çekerek kapatabilirsiniz. TİTREŞİM düğmesi titreşimi açıp kapatır. DİL satırı sırayla OTOMATİK, TÜRKÇE ve ENGLISH arasında geçiş yapar: OTOMATİK, telefonunuz Türkçeyse Türkçeyi, değilse İngilizceyi kullanır. Oyun Türkçe ve İngilizce sunulur."
      },
      {
        q: "Reklam onayımı ya da izleme tercihimi nasıl değiştiririm?",
        a: "Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de oyun, hiçbir reklam hizmeti başlamadan önce sizden “REKLAM DESTEĞİ” için izin ister. Kararınızı sonradan değiştirmek için AYARLAR’daki REKLAM DESTEĞİ anahtarını kullanın; bu anahtar yalnızca bu bölgelerde görünür. Kapatırsanız reklam gösterilmez ve ödüllü videolar sunulmaz; oyun yine de tamamen oynanır. iOS’un izleme izni için iPhone’unuzda Ayarlar › Gizlilik ve Güvenlik › İzleme bölümüne bakın; izin vermezseniz reklam kimliğiniz kullanılmaz, reklamlar daha az kişiselleştirilir ve oyun aynen çalışır. Ayrıntılar için gizlilik sayfasına bakın."
      },
      {
        q: "Bir hata buldum ya da önerim var. Nasıl bildirebilirim?",
        a: `${links.email} adresine yazın. Cihaz modelinizi (iPhone), iOS sürümünüzü ve ne olduğunu kısaca anlatın; mümkünse ekran görüntüsü ekleyin. Çeviri hatalarını ve görmek istediğiniz özellikleri de aynı adrese iletebilirsiniz.`
      }
    ],
    purchasesHeading: "Satın alımlar",
    purchases: [
      {
        q: "Oyunda gerçek parayla satın alma var mı?",
        a: "Evet, hepsi isteğe bağlı: tek seferlik Başlangıç paketi (1500 altın + ALTIN asker görünümü), tek seferlik “Reklamsız” ve üç altın paketi (500, 1800 ve 5000 altın; orta ve büyük pakette sırasıyla %20 ve %40 bonus). Fiyatlar App Store’da kendi para biriminizde görünür; hepsi ana menüdeki MAĞAZA’dadır. Oyun ücretsizdir ve bunlar olmadan da tamamen oynanır."
      },
      {
        q: "“Reklamsız” ne işe yarar?",
        a: "Koşular arasındaki zorunlu tam ekran reklamları kaldırır ve her koşuda bir kez, video izlemeden ücretsiz DEVAM ET hakkı verir. İsteğe bağlı ödüllü videolar (altını ikiye katlama, mağazada bedava altın, günlük ödülü ikiye katlama) isterseniz kullanabilmeniz için kalır. Tek seferliktir ve Apple Kimliğinize bağlıdır."
      },
      {
        q: "Satın alımlarımı nasıl geri yüklerim?",
        a: "Ana menüden MAĞAZA’yı açın, en alta inin ve SATIN ALIMLARI GERİ YÜKLE düğmesine dokunun; satın alırken kullandığınız Apple Kimliğiyle oturum açmış olmanız gerekir. Yeni bir telefonda ya da uygulamayı yeniden kurduktan sonra “Reklamsız” ve Başlangıç paketi böyle geri gelir. Altın paketleri tüketilebilir ürünlerdir ve geri yüklenmez. Mağazaya ulaşılamıyorsa oyun “Mağaza şu an kullanılamıyor” uyarısı verir: internet bağlantınızı kontrol edip tekrar deneyin."
      },
      {
        q: "Satın aldım ama ürün gelmedi ya da ödeme “beklemede” görünüyor.",
        a: `Ödeme beklemede görünüyorsa (örneğin Aile Paylaşımı’nda ebeveyn onayı bekleniyorsa) onaylandığında ürün kendiliğinden eklenir. Tek seferlik ürünler için önce SATIN ALIMLARI GERİ YÜKLE’yi deneyin. Hâlâ gelmediyse Apple’ın satın alma makbuzunu (sipariş numarasını) ekleyerek ${links.email} adresine yazın.`
      },
      {
        q: "Bir satın alımı yanlışlıkla yaptım. Para iadesi nasıl istenir?",
        a: "İade talepleri Apple tarafından yönetilir: reportaproblem.apple.com. Ödemeyi Apple aldığı için iadeyi biz yapamayız."
      }
    ]
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gameName: "ARENA 2D",
    crumbSupport: "Support",
    supportTitle: "Support",
    supportTitleIt: "Channels",
    supportIntro:
      "If you have a problem, a suggestion or feedback about ARENA 2D, write to us. You will find answers to frequently asked questions below.",
    supportSectionLabel: "Support channels",
    supportDeveloper: "Developer",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Please mention your device model (iPhone), your iOS version and a short description of the problem; add a screenshot if you can.",
    supportResponse: "Response Time",
    supportResponseHeading: "Response time",
    supportResponseText: "Requests are reviewed during business days, usually within the same day.",
    privacyCta: "Privacy",
    supportPrivacyText:
      "ARENA 2D needs no account and keeps your progress only on your device; ads are served by Unity LevelPlay and the ad networks connected to it, and purchases are processed by Apple. See the privacy page for details.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Do I need an account to play? Can I play offline?",
        a: "No. ARENA 2D has no accounts, sign-up or login; download it and play right away. The game is fully playable offline; you only need internet for the optional ad videos and for purchases."
      },
      {
        q: "How do I play?",
        a: "Drag the stick at the bottom left to move. Push the AIM stick at the bottom right in the direction you want to shoot: you aim and fire for as long as you hold it, and firing stops when you let go. Aim at a nearby enemy and your knife swings automatically. Prefer simpler controls? In Settings, set AIMING to AUTO: hold the FIRE button and the game aims for you. Tap DASH to slip through bullets: you cannot be hit while dashing. Shoot the enemies in the room; when you pick up the key one of them drops, the door at the top opens and you move on to the next room. Every fifth room hides a boss; the room after a boss has no enemies and has supplies on the floor. Stay away from spikes and lava; pits kill instantly. You can switch between two weapons and throw a grenade or a smoke grenade; enemies cannot see you in smoke. The guide is shown on first launch; reopen it any time with the HOW TO PLAY button on the main menu."
      },
      {
        q: "What are coins for? How do I earn them?",
        a: "Coins are spent on permanent upgrades on the UPGRADES screen of the main menu: in the WEAPON, ARMOR and STATS tabs you upgrade your weapons, armor and abilities (max health, damage, fire rate, crit, lifesteal and more), and the SKINS tab has soldier looks. You earn coins by playing (the money you pick up during a run), through daily missions and achievements, with the daily reward, or by watching an optional video. You can also buy them in the shop, but you do not have to: every upgrade can be earned by playing."
      },
      {
        q: "Where is my progress stored? What happens if I delete the app or switch phones?",
        a: "Your coins, upgrades, unlocked looks, records, missions, achievements and settings are stored only on your device; they are not tied to an account or a server. If you delete the app, this data is deleted too and cannot be recovered except by restoring a device backup. There is no button to move progress from one device to another: if you set up a new phone from your old phone’s backup (iCloud or a computer), your progress may come along to the extent the app’s data is included in that backup, but we cannot guarantee it. If you simply download the app on the new phone, you start from scratch; only the permanent items you bought come back, with “Restore purchases” (see below)."
      },
      {
        q: "How do I continue when my health runs out?",
        a: "When your health runs out, a “CONTINUE?” offer appears once per run and counts down 7 seconds for you to decide: watch a short rewarded video and you carry on where you were; after you come back you are invulnerable for 3 seconds and nearby enemies take damage. If you tap “NO, END RUN”, or the time runs out, the run ends. If you bought “No Ads”, continuing is free and needs no video. If no ad is ready (for example when you are offline, or you turned off ad support), the offer does not appear at all."
      },
      {
        q: "How does the daily reward work?",
        a: "The daily reward is a 7-day chain that grows every day: 50, 75, 100, 150, 200, 300 and 500 coins. Claim it by tapping the daily reward strip on the main menu, or the DAILY REWARD card in the FREE section of the SHOP; if you watch a short video you can double that day’s reward (×2). The day rolls over at midnight by your phone’s local time. If you skip a day, the chain starts again from day 1; after day 7 it starts over too."
      },
      {
        q: "Why do I see ads? How do they work?",
        a: "ARENA 2D is free and supported by ads, which are served by Unity LevelPlay and the ad networks connected to it. Rewarded videos are optional: they open only if you tap a button (such as “WATCH VIDEO TO CONTINUE”), and in return give you a continue, double the coins you earned when a run ends (×2), free coins in the shop (60 coins per video, up to 3 videos a day) or a doubled daily reward. Between runs, an occasional full-screen ad may appear when you tap “PLAY AGAIN” or “MAIN MENU”: none in your first two runs, then at most once every three runs and at least two minutes apart; no ads are ever shown during play. When you are offline or no ad is ready, the rewarded-video buttons are hidden and the game is not affected. You can turn off the forced ads with the “No Ads” purchase."
      },
      {
        q: "How do I change the sound, vibration or language?",
        a: "Tap SETTINGS on the main menu (or in the pause menu during a run). Drag the MUSIC and SOUND FX sliders to set the level, or all the way to the left to turn them off. The VIBRATION switch turns vibration on or off. The LANGUAGE row cycles between AUTO, TÜRKÇE and ENGLISH: AUTO uses Turkish if your phone is set to Turkish and English otherwise. The game is available in Turkish and English."
      },
      {
        q: "How do I change my ad consent or tracking choice?",
        a: "In the European Economic Area, the United Kingdom and Switzerland, the game asks for your permission (“AD SUPPORT”) before any ad service starts. To change your choice later, use the AD SUPPORT switch in SETTINGS; it appears only in those regions. If you turn it off, no ads are shown and rewarded videos are not offered; the game remains fully playable. For iOS’s tracking permission, see Settings › Privacy & Security › Tracking on your iPhone; if you do not allow tracking, your advertising identifier is not used, ads are less personalized and the game works exactly the same. See the privacy page for details."
      },
      {
        q: "I found a bug or have a suggestion. How do I report it?",
        a: `Write to ${links.email}. Briefly describe your device model (iPhone), your iOS version and what happened, and add a screenshot if you can. You can also send us translation mistakes and feature ideas at the same address.`
      }
    ],
    purchasesHeading: "Purchases",
    purchases: [
      {
        q: "Does the game have real-money purchases?",
        a: "Yes, all optional: a one-time Starter Pack (1500 coins + the GOLD soldier look), a one-time “No Ads” and three coin packs (500, 1800 and 5000 coins; the medium and big packs include a 20% and a 40% bonus). Prices are shown in your own currency by the App Store, and everything is in the SHOP on the main menu. The game is free and fully playable without any of them."
      },
      {
        q: "What does “No Ads” do?",
        a: "It removes the forced full-screen ads between runs and gives you one free CONTINUE every run, no video needed. The optional rewarded videos (doubling your coins, free coins in the shop, doubling the daily reward) stay available if you want them. It is a one-time purchase tied to your Apple ID."
      },
      {
        q: "How do I restore my purchases?",
        a: "From the main menu open SHOP, scroll to the bottom and tap RESTORE PURCHASES; you need to be signed in with the Apple ID you bought with. On a new phone, or after reinstalling the app, this brings back “No Ads” and the Starter Pack. Coin packs are consumable and are not restored. If the store cannot be reached, the game says “The store is unavailable right now”: check your internet connection and try again."
      },
      {
        q: "I bought something but it did not arrive, or the payment says “pending”.",
        a: `If the payment is pending (for example waiting for a parent’s approval under Family Sharing), the item is added automatically once it is approved. For one-time items, first try RESTORE PURCHASES. If it still has not arrived, write to ${links.email} and include Apple’s receipt (order number).`
      },
      {
        q: "I bought something by mistake. How do I get a refund?",
        a: "Refund requests are handled by Apple: reportaproblem.apple.com. Apple takes the payment, so we cannot issue the refund ourselves."
      }
    ]
  }
};

/**
 * Support page for ARENA 2D, the address given to the App Store as the support URL. Same skeleton as TuglaSupport
 * (three cards) plus the FAQ and purchases sections; the game has no page of its own yet, so its name in the
 * breadcrumb is plain text. The FAQ describes the game as shipped (menu and button names, ad rules, the 7-day daily
 * reward, the SHOP and its five purchases, Restore Purchases at the bottom of the SHOP): the numbers come from the
 * game's AdConfig.cs, DailyRewards.cs and IapService.cs, so when those change update the Turkish and English copy
 * above together.
 */
export function Arena2dSupport({ locale }: { locale: Locale }) {
  const t = arena2dCopy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.crumbGames}</Link>
          <span>/</span>
          <span>{t.gameName}</span>
          <span>/</span>
          <span>{t.crumbSupport}</span>
        </div>
        <h1>
          {t.supportTitle} <span className="it">{t.supportTitleIt}</span>
        </h1>
        <p className="meta">{t.supportIntro}</p>
      </header>

      <section className="feature-grid" aria-label={t.supportSectionLabel}>
        <div className="channel-card">
          <span className="label">{t.supportDeveloper}</span>
          <h3>{t.supportDeveloperName}</h3>
          <p>{t.supportDeveloperText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <a className="link" href={`https://${links.domain}`} target="_blank" rel="noreferrer">
            {links.domain}
          </a>
        </div>

        <div className="channel-card">
          <span className="label">{t.supportResponse}</span>
          <h3>{t.supportResponseHeading}</h3>
          <p>{t.supportResponseText}</p>
        </div>

        <div className="channel-card">
          <span className="label">{t.privacyCta}</span>
          <h3>{t.privacyCta}</h3>
          <p>{t.supportPrivacyText}</p>
          <Link className="link" href={`/${locale}/games/arena2d/privacy/`}>
            {t.privacyCta} →
          </Link>
        </div>
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.faqHeading}</h2>
        {t.faq.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.purchasesHeading}</h2>
        {t.purchases.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

const gezegenCopy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gameName: "Gezegen",
    crumbSupport: "Destek",
    supportTitle: "Destek",
    supportTitleIt: "Kanalları",
    supportIntro:
      "Gezegen ile ilgili bir sorununuz, öneriniz ya da geri bildiriminiz varsa bize yazın. Sık sorulan soruların yanıtlarını aşağıda bulabilirsiniz.",
    supportSectionLabel: "Destek kanalları",
    supportDeveloper: "Geliştirici",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Yazarken cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve yaşadığınız sorunu kısaca belirtin; mümkünse ekran görüntüsü ekleyin.",
    supportResponse: "Yanıt Süresi",
    supportResponseHeading: "Yanıt süresi",
    supportResponseText: "Talepler iş günleri içinde, genellikle aynı gün değerlendirilir.",
    privacyCta: "Gizlilik",
    supportPrivacyText:
      "Gezegen hesap gerektirmez ve ilerlemenizi yalnızca cihazınızda saklar; reklamları Google AdMob gösterir. Ayrıntılar için gizlilik sayfasına bakın.",
    faqHeading: "Sık sorulan sorular",
    faq: [
      {
        q: "Oynamak için hesap açmam gerekir mi?",
        a: "Hayır. Gezegen’de hesap, kayıt ya da giriş yoktur; indirip hemen oynayabilirsiniz. Yalnızca dünya sıralaması için, isteğe bağlı olarak cihazınızın Game Center hesabı kullanılır."
      },
      {
        q: "Gezegenler nasıl birleşir? Oyun ne zaman biter?",
        a: "Aynı iki gezegen birbirine değince bir üst gezegene dönüşür: Asteroit, Ay, Merkür, Mars, Venüs, Dünya, Neptün, Uranüs, Satürn, Jüpiter ve Güneş. İki Güneş birleşirse Süpernova patlar. Gezegenler kavanozun üstündeki çizginin üzerinde çok uzun kalırsa oyun biter."
      },
      {
        q: "İlerlemem nerede saklanıyor? Uygulamayı silersem ya da yeni cihaza geçersem ne olur?",
        a: "En yüksek skorunuz, altınınız, mağazadan aldıklarınız, başarımlarınız ve ayarlarınız yalnızca cihazınızda saklanır; bir hesaba ya da sunucuya bağlı değildir. Uygulamayı silerseniz bu veriler de silinir ve yeni bir cihaza kendiliğinden taşınmaz; yalnızca cihaz yedeğinizden geri yüklenebilir."
      },
      {
        q: "Yarım bıraktığım oyuna ne olur?",
        a: "Yarım kalan oyun, iOS uygulamayı arka planda kapatsa bile kaydedilir. Ana menüde “Devam et” ile kaldığınız yerden sürdürebilir ya da “Yeni oyun” ile baştan başlayabilirsiniz."
      },
      {
        q: "Oyun bitince nasıl devam ederim? Altınla devam ile reklamla devam arasındaki fark ne?",
        a: "Oyun bitince tur başına bir kez devam edebilirsiniz: “Devam et” düğmesi altın harcar, “Reklam izle” düğmesi ise ücretsizdir (kısa bir reklam izlersiniz). İkisi aynı hakkı kullanır; biri kullanılınca diğeri kalkar. Devam edince üstteki gezegenler kalkar ve oyun sürer."
      },
      {
        q: "Sesi, titreşimi ya da dili nasıl değiştiririm?",
        a: "Ana menünün altındaki dişli simgesine dokunarak Ayarlar’ı açın. Ses ve Titreşim çubuklarıyla seviyeyi ayarlayabilir, çubuğu en sola çekerek kapatabilirsiniz. Gezegen cihazınızın diliyle açılır; cihaz diliniz desteklenmiyorsa İngilizce kullanılır. Dili değiştirmek için Ayarlar’daki Dil listesinden istediğiniz dili seçin; seçiminiz kaydedilir. Oyun 73 dilde sunulur."
      },
      {
        q: "Neden reklam görüyorum? Reklamlar nasıl çalışıyor?",
        a: "Gezegen ücretsizdir ve reklamlarla desteklenir; reklamları Google AdMob gösterir. Ödüllü reklamlar isteğe bağlıdır: yalnızca “Reklam izle” yazan ya da oynat (▶) simgesi taşıyan bir düğmeye dokunursanız açılır ve karşılığında oyuna devam hakkı, turun altınını ikiye katlama (×2) ya da mağazada bedava altın verir; mağazadaki bedava altının bekleme süresi ve günlük sınırı vardır. Turlar arasında, “Tekrar oyna”ya dokunduğunuzda seyrek bir tam ekran reklam çıkabilir; oyun sırasında hiç reklam gösterilmez. İnternet yokken ya da reklam hazır değilken reklam düğmeleri görünmez ve oyun etkilenmez."
      },
      {
        q: "Reklam onay formunu ya da izleme tercihimi nasıl yeniden açarım?",
        a: "Avrupa Ekonomik Alanı, Birleşik Krallık ve benzeri bölgelerde ilk açılışta Google’ın onay formu gösterilir. Tercihinizi sonradan değiştirmek için oyunda Ayarlar › Gizlilik ayarları düğmesine dokunun; bu düğme yalnızca onay gerektiren bölgelerde görünür. iOS’un izleme izni için iPhone ya da iPad’inizde Ayarlar › Gizlilik ve Güvenlik › İzleme bölümüne bakın."
      },
      {
        q: "Dünya skor tablosuna nasıl katılırım? Skorum neden görünmüyor?",
        a: "Skor Tablosu ekranı bu cihazdaki en iyi oyunlarınızı gösterir. Dünya sıralaması Apple Game Center üzerinden çalışır: iPhone ya da iPad’inizde Game Center’a giriş yaptıysanız en yüksek skorunuz Apple’a gönderilir ve Skor Tablosu ekranındaki “Dünya sıralaması” düğmesi Game Center sıralamasını açar. Giriş yapmadıysanız bu düğme görünmez; iOS Ayarlar’dan Game Center’a giriş yapın, bekleyen rekorunuz giriş yapınca gönderilir."
      },
      {
        q: "Bir hata buldum ya da önerim var. Nasıl bildirebilirim?",
        a: `${links.email} adresine yazın. Cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve ne olduğunu kısaca anlatın; mümkünse ekran görüntüsü ekleyin. Çeviri hatalarını ve görmek istediğiniz özellikleri de aynı adrese gönderebilirsiniz.`
      }
    ],
    purchasesHeading: "Mağaza ve satın alımlar",
    purchases: [
      {
        q: "Oyunda gerçek parayla satın alma var mı?",
        a: "Şu anda yok. Gezegen ücretsizdir ve gerçek parayla satın alma sunmaz. Mağazadaki kavanozlar, gökyüzleri, gezegen stilleri ve kalıcı yetenekler oyun içi altınla alınır; altın oynayarak, başarımlarla, günlük ödülle ya da isteğe bağlı reklam izleyerek kazanılır."
      },
      {
        q: "Mağazadan yanlışlıkla bir ürün aldım. Geri alabilir miyim?",
        a: "Mağazada satın alma iki dokunuşla onaylanır. Yine de yanlışlıkla aldıysanız Mağaza ekranındaki “Sat” düğmesine, ardından ürüne dokunup tekrar dokunarak onaylayın: ürünü yarı fiyatına geri satarsınız. Varsayılan ürünler ve başarımla açılan ürünler satılamaz."
      }
    ]
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gameName: "Gezegen",
    crumbSupport: "Support",
    supportTitle: "Support",
    supportTitleIt: "Channels",
    supportIntro:
      "If you have a problem, a suggestion or feedback about Gezegen, write to us. You will find answers to frequently asked questions below.",
    supportSectionLabel: "Support channels",
    supportDeveloper: "Developer",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Please mention your device model (iPhone/iPad), your iOS version and a short description of the problem; add a screenshot if you can.",
    supportResponse: "Response Time",
    supportResponseHeading: "Response time",
    supportResponseText: "Requests are reviewed during business days, usually within the same day.",
    privacyCta: "Privacy",
    supportPrivacyText:
      "Gezegen needs no account and keeps your progress only on your device; ads are served by Google AdMob. See the privacy page for details.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Do I need an account to play?",
        a: "No. Gezegen has no accounts, sign-up or login; download it and play right away. Your device’s Game Center account is used only for the world ranking, and only if you choose to."
      },
      {
        q: "How do planets merge? When does the game end?",
        a: "When two matching planets touch they merge into the next one up: Asteroid, Moon, Mercury, Mars, Venus, Earth, Neptune, Uranus, Saturn, Jupiter and the Sun. Merge two Suns and a Supernova explodes. If planets stay above the line at the top of the jar for too long, the game ends."
      },
      {
        q: "Where is my progress stored? What happens if I delete the app or switch devices?",
        a: "Your best score, gold, shop items, achievements and settings are stored only on your device; they are not tied to an account or a server. If you delete the app, this data is deleted too and does not move to a new device by itself; it can only be restored from a device backup."
      },
      {
        q: "What happens to a game I leave unfinished?",
        a: "An unfinished game is saved, even if iOS closes the app in the background. From the main menu, tap “Continue” to pick up where you left off, or “New game” to start over."
      },
      {
        q: "How do I continue after the game ends? What is the difference between continuing with gold and with an ad?",
        a: "When the game ends you can continue once per round: the “Continue” button spends gold, while the “Watch ad” button is free (you watch a short ad). Both use the same chance; once one is used the other disappears. After you continue, the planets at the top are cleared and the game goes on."
      },
      {
        q: "How do I change the sound, vibration or language?",
        a: "Tap the gear icon at the bottom of the main menu to open Settings. Use the Sound and Vibration sliders to set the level, or drag a slider all the way to the left to turn it off. Gezegen opens in your device’s language, or in English if your language is not supported. To change it, pick a language from the Language list in Settings; your choice is saved. The game is available in 73 languages."
      },
      {
        q: "Why do I see ads? How do they work?",
        a: "Gezegen is free and supported by ads, which are served by Google AdMob. Rewarded ads are optional: they open only if you tap a button labelled “Watch ad” or marked with a play (▶) icon, and in return give you a chance to continue a game, double a round’s gold (×2) or free gold in the shop; the shop’s free gold has a waiting time and a daily limit. Between rounds, an occasional full-screen ad may appear when you tap “Play again”; no ads are ever shown during play. When you are offline or no ad is ready, the ad buttons are hidden and the game is not affected."
      },
      {
        q: "How do I reopen the ad consent form or change my tracking choice?",
        a: "In the European Economic Area, the United Kingdom and similar regions, Google’s consent form is shown at first launch. To change your choice later, tap Settings › Privacy settings in the game; this button appears only in regions where consent is required. For iOS’s tracking permission, see Settings › Privacy & Security › Tracking on your iPhone or iPad."
      },
      {
        q: "How do I join the world leaderboard? Why is my score missing?",
        a: "The Leaderboard screen shows your best games on this device. The world ranking runs on Apple Game Center: if you are signed in to Game Center on your iPhone or iPad, your best score is submitted to Apple and the “World ranking” button on the Leaderboard screen opens the Game Center ranking. If you are not signed in, that button is hidden; sign in to Game Center in iOS Settings and your pending record is submitted once you do."
      },
      {
        q: "I found a bug or have a suggestion. How do I report it?",
        a: `Write to ${links.email}. Briefly describe your device model (iPhone/iPad), your iOS version and what happened, and add a screenshot if you can. You can also send us translation mistakes and feature ideas at the same address.`
      }
    ],
    purchasesHeading: "Shop and purchases",
    purchases: [
      {
        q: "Does the game have real-money purchases?",
        a: "Not at the moment. Gezegen is free and offers no real-money purchases. Jars, skies, planet styles and permanent perks in the shop are bought with in-game gold, which you earn by playing, through achievements, the daily reward, or by watching an optional ad."
      },
      {
        q: "I bought something in the shop by mistake. Can I get it back?",
        a: "Purchases in the shop are confirmed with two taps. If you still bought something by mistake, tap the “Sell” button on the Shop screen, then tap the item and tap again to confirm: you sell it back for half its price. Default items and items unlocked by achievements cannot be sold."
      }
    ]
  }
};

/**
 * Support page for Gezegen, the address given to the App Store as the support URL. Same skeleton as HalkaSupport (three
 * cards) plus the FAQ sections; the game has no page of its own yet, so its name in the breadcrumb is plain text.
 */
export function GezegenSupport({ locale }: { locale: Locale }) {
  const t = gezegenCopy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.crumbGames}</Link>
          <span>/</span>
          <span>{t.gameName}</span>
          <span>/</span>
          <span>{t.crumbSupport}</span>
        </div>
        <h1>
          {t.supportTitle} <span className="it">{t.supportTitleIt}</span>
        </h1>
        <p className="meta">{t.supportIntro}</p>
      </header>

      <section className="feature-grid" aria-label={t.supportSectionLabel}>
        <div className="channel-card">
          <span className="label">{t.supportDeveloper}</span>
          <h3>{t.supportDeveloperName}</h3>
          <p>{t.supportDeveloperText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <a className="link" href={`https://${links.domain}`} target="_blank" rel="noreferrer">
            {links.domain}
          </a>
        </div>

        <div className="channel-card">
          <span className="label">{t.supportResponse}</span>
          <h3>{t.supportResponseHeading}</h3>
          <p>{t.supportResponseText}</p>
        </div>

        <div className="channel-card">
          <span className="label">{t.privacyCta}</span>
          <h3>{t.privacyCta}</h3>
          <p>{t.supportPrivacyText}</p>
          <Link className="link" href={`/${locale}/games/gezegen/privacy/`}>
            {t.privacyCta} →
          </Link>
        </div>
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.faqHeading}</h2>
        {t.faq.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.purchasesHeading}</h2>
        {t.purchases.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

const halkaCopy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gameName: "Halka",
    crumbSupport: "Destek",
    supportTitle: "Destek",
    supportTitleIt: "Kanalları",
    supportIntro: "Halka ile ilgili bir sorununuz, öneriniz ya da geri bildiriminiz varsa bize yazın.",
    supportSectionLabel: "Destek kanalları",
    supportDeveloper: "Geliştirici",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Yazarken cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve yaşadığınız sorunu kısaca belirtin; mümkünse ekran görüntüsü ekleyin.",
    supportResponse: "Yanıt Süresi",
    supportResponseHeading: "Yanıt süresi",
    supportResponseText: "Talepler iş günleri içinde, genellikle aynı gün değerlendirilir.",
    privacyCta: "Gizlilik",
    supportPrivacyText:
      "Halka hesap gerektirmez ve ilerlemenizi yalnızca cihazınızda saklar; reklamları Google AdMob gösterir. Ayrıntılar için gizlilik sayfasına bakın."
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gameName: "Halka",
    crumbSupport: "Support",
    supportTitle: "Support",
    supportTitleIt: "Channels",
    supportIntro: "If you have a problem, a suggestion or feedback about Halka, write to us.",
    supportSectionLabel: "Support channels",
    supportDeveloper: "Developer",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Please mention your device model (iPhone/iPad), your iOS version and a short description of the problem; add a screenshot if you can.",
    supportResponse: "Response Time",
    supportResponseHeading: "Response time",
    supportResponseText: "Requests are reviewed during business days, usually within the same day.",
    privacyCta: "Privacy",
    supportPrivacyText:
      "Halka needs no account and keeps your progress only on your device; ads are served by Google AdMob. See the privacy page for details."
  }
};

/**
 * Support page for Halka, the address given to the App Store as the support URL. Mirrors the app support pages
 * (TomarSupport); the game has no page of its own yet, so its name in the breadcrumb is plain text.
 */
export function HalkaSupport({ locale }: { locale: Locale }) {
  const t = halkaCopy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.crumbGames}</Link>
          <span>/</span>
          <span>{t.gameName}</span>
          <span>/</span>
          <span>{t.crumbSupport}</span>
        </div>
        <h1>
          {t.supportTitle} <span className="it">{t.supportTitleIt}</span>
        </h1>
        <p className="meta">{t.supportIntro}</p>
      </header>

      <section className="feature-grid" aria-label={t.supportSectionLabel}>
        <div className="channel-card">
          <span className="label">{t.supportDeveloper}</span>
          <h3>{t.supportDeveloperName}</h3>
          <p>{t.supportDeveloperText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <a className="link" href={`https://${links.domain}`} target="_blank" rel="noreferrer">
            {links.domain}
          </a>
        </div>

        <div className="channel-card">
          <span className="label">{t.supportResponse}</span>
          <h3>{t.supportResponseHeading}</h3>
          <p>{t.supportResponseText}</p>
        </div>

        <div className="channel-card">
          <span className="label">{t.privacyCta}</span>
          <h3>{t.privacyCta}</h3>
          <p>{t.supportPrivacyText}</p>
          <Link className="link" href={`/${locale}/games/halka/privacy/`}>
            {t.privacyCta} →
          </Link>
        </div>
      </section>
    </main>
  );
}

const prismFitCopy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gameName: "Prism Fit",
    crumbSupport: "Destek",
    supportTitle: "Destek",
    supportTitleIt: "Kanalları",
    supportIntro:
      "Prism Fit ile ilgili bir sorununuz, öneriniz ya da geri bildiriminiz varsa bize yazın. Sık sorulan soruların yanıtlarını aşağıda bulabilirsiniz.",
    supportSectionLabel: "Destek kanalları",
    supportDeveloper: "Geliştirici",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Yazarken cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve yaşadığınız sorunu kısaca belirtin; mümkünse ekran görüntüsü ekleyin.",
    supportResponse: "Yanıt Süresi",
    supportResponseHeading: "Yanıt süresi",
    supportResponseText: "Talepler iş günleri içinde, genellikle aynı gün değerlendirilir.",
    privacyCta: "Gizlilik",
    supportPrivacyText:
      "Prism Fit hesap gerektirmez ve ilerlemenizi yalnızca cihazınızda saklar; reklamları Google AdMob gösterir. Ayrıntılar için gizlilik sayfasına bakın.",
    faqHeading: "Sık sorulan sorular",
    faq: [
      {
        q: "Oynamak için hesap açmam gerekir mi?",
        a:
          "Hayır. Prism Fit’te hesap, kayıt ya da giriş yoktur; indirip hemen oynayabilirsiniz. Cihazınızın Game Center hesabı yalnızca isteğe bağlı sıralamalar (dünya ve arkadaşlar) için kullanılır."
      },
      {
        q: "Oyun nasıl oynanır? Hangi oyun kipleri var?",
        a:
          "Her turda üç parça gelir: birini parmağınızla sürükleyip 8x8’lik tahtaya bırakın. Bir satırı ya da sütunu tamamen doldurunca patlar ve puan verir; art arda silmek kombo çarpanını büyütür, tahtayı tamamen boşaltmak kusursuz bonus kazandırır. Hiçbir parça sığmayınca oyun biter. İlk oyununuz kısa bir öğreticiyle başlar; sonradan yeniden görmek için Ayarlar’daki ? düğmesine dokunun (yalnızca yarım oyun yokken görünür). Ana menüde “Oyna”ya dokununca dört kipten birini seçersiniz: Klasik, Günlük bulmaca, Zen ve Blitz."
      },
      {
        q: "Günlük bulmaca, Zen ve Blitz nasıl çalışır?",
        a:
          "Klasik: parçalar sığmayana kadar oynarsınız. Günlük bulmaca: her gün herkes aynı başlangıç tahtası ve parça sırasıyla oynar; istediğiniz kadar deneyebilirsiniz, günün en iyi skoru sayılır. Günün bulmacasını ilk kez bitirdiğinizde seriyle büyüyen bir altın ödülü kazanırsınız; her gün oynadıkça seri büyür, bir günü atlarsanız sıfırlanır. Gün, UTC saatine göre 00:00’da (Türkiye’de 03:00) yenilenir. Zen: oyun bitmez, hamle kalmayınca tahta kendiliğinden temizlenir; bu kipte altın, rekor ve istatistik kazanılmaz. Blitz: 60 saniyeniz vardır; silinen her satır ya da sütun süreye 2 saniye ekler (en çok 90 saniye), süre dolunca oyun biter."
      },
      {
        q: "İlerlemem nerede saklanıyor? Uygulamayı silersem ya da yeni cihaza geçersem ne olur?",
        a:
          "En yüksek skorunuz, altınınız, mağazadan aldıklarınız, başarımlarınız, günlük bulmaca seriniz ve ayarlarınız yalnızca cihazınızda saklanır; bir hesaba ya da sunucuya bağlı değildir. Uygulamayı silerseniz bu veriler de silinir ve cihaz yedeğinden geri yükleme dışında geri getirilemez. İlerlemeyi bir cihazdan diğerine aktaran bir düğme yoktur: yeni cihazı eski cihazınızın yedeğinden (iCloud ya da bilgisayar) kurarsanız, uygulamanın verileri yedeğe dahil edildiği ölçüde ilerlemeniz de gelebilir; bunu garanti edemeyiz. Uygulamayı yeni cihaza sıfırdan indirirseniz ilerleme gelmez."
      },
      {
        q: "Yarım bıraktığım oyuna ne olur?",
        a:
          "Yarım kalan oyun, iOS uygulamayı arka planda kapatsa bile kaydedilir ve aynı kipte sürer. Ana menüde “Devam et” ile kaldığınız yerden sürdürebilir ya da “Yeni oyun” ile bir kip seçip baştan başlayabilirsiniz."
      },
      {
        q: "Oyun bitince nasıl devam ederim? Altınla devam ile reklamla devam arasındaki fark ne?",
        a:
          "Klasik kipte oyun bitince tur başına bir kez devam edebilirsiniz: “Devam et” düğmesi altın harcar (bedeli düğmenin üzerinde yazar), “Reklam izle” düğmesi ise ücretsizdir (kısa bir reklam izlersiniz). İkisi aynı hakkı kullanır; biri kullanılınca diğeri kalkar. Devam edince tahtadaki en dolu üç satır temizlenir ve oyun sürer. Günlük bulmaca ve Blitz’de “Devam et” yoktur; Zen’de oyun zaten bitmez."
      },
      {
        q: "Sesi, titreşimi ya da ses stilini nasıl değiştiririm?",
        a:
          "Ana menünün alt kısmındaki dişli simgesine dokunarak Ayarlar’ı açın. Ses ve Titreşim çubuklarıyla seviyeyi ayarlayabilir, çubuğu en sola çekerek kapatabilirsiniz. Ses stili satırında Yumuşak (varsayılan) ya da Klasik sesleri seçebilirsiniz."
      },
      {
        q: "Oyunun dilini nasıl değiştiririm?",
        a:
          "Prism Fit cihazınızın diliyle açılır; cihaz diliniz desteklenmiyorsa İngilizce kullanılır. Dili değiştirmek için Ayarlar’daki Dil listesinden istediğiniz dili seçin; seçiminiz kaydedilir. Oyun 73 dilde sunulur."
      },
      {
        q: "Neden reklam görüyorum? Reklamlar nasıl çalışıyor?",
        a:
          "Prism Fit ücretsizdir ve reklamlarla desteklenir; reklamları Google AdMob gösterir. Ödüllü reklamlar isteğe bağlıdır: yalnızca “Reklam izle” yazan ya da oynat (▶) simgesi taşıyan bir düğmeye dokunursanız açılır ve karşılığında ücretsiz devam hakkı, bir oyunda kazandığınız altını ikiye katlama (×2) ya da mağazada bedava altın verir; mağazadaki bedava altının bekleme süresi ve günlük sınırı vardır. Bir oyun bittikten sonra yeni oyuna geçerken seyrek olarak tam ekran reklam çıkabilir; oyun sırasında hiçbir zaman reklam gösterilmez. Ödüllü reklam hazır değilse ilgili düğmeler görünmez. Tam ekran reklamları “Reklamları kaldır” satın alımıyla kapatabilirsiniz."
      },
      {
        q: "Reklam onay formunu ya da izleme tercihimi nasıl yeniden açarım?",
        a:
          "Avrupa Ekonomik Alanı, Birleşik Krallık ve benzeri bölgelerde ilk açılışta Google’ın onay formu gösterilir. Tercihinizi sonradan değiştirmek için oyunda Ayarlar › Gizlilik ayarları düğmesine dokunun; bu düğme yalnızca onay gerektiren bölgelerde görünür. iOS’taki izleme iznini ise cihazınızın Ayarlar › Gizlilik ve Güvenlik › İzleme bölümünden istediğiniz zaman değiştirebilirsiniz; izin vermezseniz kişiselleştirilmemiş reklamlar gösterilir. Ayrıntılar için gizlilik sayfasına bakın."
      },
      {
        q: "Dünya ve arkadaş sıralamasına nasıl katılırım? Skorum neden görünmüyor?",
        a:
          "Ana menüdeki Skor Tablosu ekranı cihazınızdaki en iyi oyunlarınızı (“Bu cihaz” sekmesi) gösterir. Dünya ve arkadaş sıralamaları Apple Game Center üzerinden çalışır: iPhone ya da iPad’inizde Game Center’a giriş yaptıysanız “Dünya” ve “Arkadaşlar” sekmeleri görünür; rekorlarınız Apple’a gönderilir (Klasik, Günlük bulmaca ve Blitz için ayrı sıralamalar vardır, listenin üstündeki düğmelerden seçersiniz). “Arkadaşlar” sekmesi için iOS, arkadaş listenize erişim izni isteyebilir; arkadaşlarınızın henüz skoru yoksa liste boş görünür (Game Center’dan arkadaş ekleyebilirsiniz). Sağ alttaki dünya simgesi Apple’ın kendi Game Center ekranını açar. Giriş yapmadıysanız bu sekmeler görünmez ve skorlarınız yalnızca bu cihazda kalır; cihazınızın Ayarlar uygulamasından Game Center’a giriş yapıp oyunu yeniden açın. Yeni bir rekor listede hemen görünmüyorsa kısa bir süre sonra sekmeyi yeniden açın."
      },
      {
        q: "Skorumu nasıl paylaşırım? Oyun neden beni değerlendirmeye çağırıyor?",
        a:
          "Oyun bittiğinde (skorunuz sıfırdan büyükse) paylaş simgesine dokunun: iOS’un paylaşma sayfası açılır ve skorunuzu içeren kısa bir mesajı istediğiniz uygulamayla gönderebilirsiniz; paylaşma sayfası açılamazsa mesaj panoya kopyalanır. Yeni bir rekor kırdığınızda (en az dört oyundan sonra) iOS’un standart değerlendirme penceresi bir kez istenebilir; gösterilip gösterilmeyeceği Apple’ın kararıdır ve değerlendirme yapmak zorunda değilsiniz."
      },
      {
        q: "Bir hata buldum ya da önerim var. Nasıl bildirebilirim?",
        a:
          `${links.email} adresine yazın. Cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve ne olduğunu kısaca anlatın; mümkünse ekran görüntüsü ekleyin. Çeviri hatalarını ve görmek istediğiniz özellikleri de aynı adrese iletebilirsiniz.`
      }
    ],
    purchasesHeading: "Satın alımlar",
    purchases: [
      {
        q: "Oyunda gerçek parayla satın alma var mı?",
        a:
          "Yalnızca bir tane: isteğe bağlı, tek seferlik “Reklamları kaldır” satın alımı (turlar arası tam ekran reklamları kapatır; isteğe bağlı ödüllü reklamlar kalır). Oyun ücretsizdir ve bu satın alma olmadan da tamamen oynanır. Mağazadaki renk paletleri, tahta temaları, blok stilleri ve kalıcı yetenekler gerçek parayla değil, oyun içi altınla alınır (birkaçı başarımlarla açılır); altını oynayarak, günlük ödülle ya da isteğe bağlı ödüllü reklam izleyerek kazanırsınız."
      },
      {
        q: "Reklamları nasıl kaldırırım? Satın alımımı nasıl geri yüklerim?",
        a:
          "“Reklamları kaldır” Ayarlar ekranından (ana menüdeki dişli simgesi) yapılır, fiyatı düğmede yazar ve Apple Kimliğinize bağlıdır. Yeni bir cihazda ya da uygulamayı yeniden kurduktan sonra aynı Apple Kimliğiyle Ayarlar’daki “Satın alımları geri yükle” düğmesine dokunun. Bu satırlar yalnızca App Store ürün bilgisini getirebildiğinde görünür: göremiyorsanız internet bağlantınızı kontrol edip oyunu yeniden açın. İade talepleri Apple tarafından yönetilir: reportaproblem.apple.com."
      },
      {
        q: "Mağazadan yanlışlıkla bir ürün aldım. Geri alabilir miyim?",
        a:
          "Mağazada satın alma iki dokunuşla onaylanır. Yine de yanlışlıkla aldıysanız Mağaza ekranındaki “Sat” düğmesine, ardından ürüne dokunup tekrar dokunarak onaylayın: ürünü yarı fiyatına geri satmış olursunuz. Varsayılan ürünler ve başarımla açılan ürünler satılamaz."
      }
    ]
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gameName: "Prism Fit",
    crumbSupport: "Support",
    supportTitle: "Support",
    supportTitleIt: "Channels",
    supportIntro:
      "If you have a problem, a suggestion or feedback about Prism Fit, write to us. You will find answers to frequently asked questions below.",
    supportSectionLabel: "Support channels",
    supportDeveloper: "Developer",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Please mention your device model (iPhone/iPad), your iOS version and a short description of the problem; add a screenshot if you can.",
    supportResponse: "Response Time",
    supportResponseHeading: "Response time",
    supportResponseText: "Requests are reviewed during business days, usually within the same day.",
    privacyCta: "Privacy",
    supportPrivacyText:
      "Prism Fit needs no account and keeps your progress only on your device; ads are served by Google AdMob. See the privacy page for details.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Do I need an account to play?",
        a:
          "No. Prism Fit has no accounts, sign-up or login; download it and play right away. Your device’s Game Center account is used only for the optional rankings (world and friends)."
      },
      {
        q: "How do I play? Which game modes are there?",
        a:
          "Each turn you get three pieces: drag one with your finger onto the 8x8 board. Fill a whole row or column and it bursts for points; clearing lines back to back builds the combo multiplier, and emptying the whole board earns a perfect-clear bonus. When none of the pieces fit, the game is over. Your first game starts with a short tutorial; to see it again, tap the ? button in Settings (it appears only when there is no unfinished game). Tap “Play” on the main menu to choose one of four modes: Classic, Daily challenge, Zen and Blitz."
      },
      {
        q: "How do Daily challenge, Zen and Blitz work?",
        a:
          "Classic: you play until no piece fits. Daily challenge: everyone plays the same starting board and piece order each day; you can try as often as you like and your best score of the day counts. The first time you finish the day’s challenge you earn a gold reward that grows with your streak; the streak grows each day you play and resets if you skip a day. The day rolls over at 00:00 UTC (03:00 in Türkiye). Zen: there is no game over; when no move is left the board clears itself, and no gold, records or statistics are earned in this mode. Blitz: you have 60 seconds; each row or column you clear adds 2 seconds (up to 90 seconds), and the game ends when time runs out."
      },
      {
        q: "Where is my progress stored? What happens if I delete the app or switch devices?",
        a:
          "Your best score, gold, shop items, achievements, daily-challenge streak and settings are stored only on your device; they are not tied to an account or a server. If you delete the app, this data is deleted too and cannot be recovered except by restoring a device backup. There is no button to move progress from one device to another: if you set up a new device from your old device’s backup (iCloud or a computer), your progress may come along to the extent the app’s data is included in that backup, but we cannot guarantee it. If you simply download the app on the new device, you start from scratch."
      },
      {
        q: "What happens to a game I leave unfinished?",
        a:
          "An unfinished game is saved, even if iOS closes the app in the background, and it resumes in the same mode. From the main menu, tap “Continue” to pick up where you left off, or “New game” to choose a mode and start over."
      },
      {
        q: "How do I continue after the game ends? What is the difference between continuing with gold and with an ad?",
        a:
          "In Classic mode you can continue once per game after it ends: the “Continue” button spends gold (the cost is shown on the button), while the “Watch ad” button is free (you watch a short ad). Both use the same chance; once one is used the other disappears. After you continue, the three fullest rows on the board are cleared and the game goes on. There is no “Continue” in Daily challenge or Blitz, and Zen never ends."
      },
      {
        q: "How do I change the sound, vibration or sound style?",
        a:
          "Tap the gear icon at the bottom of the main menu to open Settings. Use the Sound and Vibration sliders to set the level, or drag a slider all the way to the left to turn it off. Under Sound style you can choose Soft (the default) or Classic."
      },
      {
        q: "How do I change the game’s language?",
        a:
          "Prism Fit opens in your device’s language, or in English if your language is not supported. To change it, pick a language from the Language list in Settings; your choice is saved. The game is available in 73 languages."
      },
      {
        q: "Why do I see ads? How do they work?",
        a:
          "Prism Fit is free and supported by ads, which are served by Google AdMob. Rewarded ads are optional: they open only if you tap a button labelled “Watch ad” or marked with a play (▶) icon, and in return give you a free continue, doubling the gold you earned in a game (×2) or free gold in the shop; the shop’s free gold has a waiting time and a daily limit. After a game ends, an occasional full-screen ad may appear when you move on to a new game; no ads are ever shown during play. If a rewarded ad is not ready, the related buttons are hidden. You can turn off the full-screen ads with the “Remove ads” purchase."
      },
      {
        q: "How do I reopen the ad consent form or change my tracking choice?",
        a:
          "In the European Economic Area, the United Kingdom and similar regions, Google’s consent form is shown at first launch. To change your choice later, tap Settings › Privacy settings in the game; this button appears only in regions where consent is required. You can change the iOS tracking permission at any time under your device’s Settings › Privacy & Security › Tracking; if you do not allow tracking, non-personalized ads are shown. See the privacy page for details."
      },
      {
        q: "How do I join the world and friends rankings? Why is my score missing?",
        a:
          "The Leaderboard screen on the main menu shows your best games on this device (the “This device” tab). The world and friends rankings run on Apple Game Center: if you are signed in to Game Center on your iPhone or iPad, the “World” and “Friends” tabs appear and your records are submitted to Apple (Classic, Daily challenge and Blitz each have their own ranking; pick one with the buttons above the list). For the “Friends” tab, iOS may ask for permission to access your friends list; if your friends have no score yet, the list looks empty (you can add friends in Game Center). The world icon at the bottom right opens Apple’s own Game Center screen. If you are not signed in, these tabs are hidden and your scores stay on this device; sign in to Game Center from your device’s Settings app and reopen the game. If a new record does not show up in the list right away, reopen the tab after a short while."
      },
      {
        q: "How do I share my score? Why does the game ask me to rate it?",
        a:
          "When a game ends (and your score is above zero), tap the share icon: iOS’s share sheet opens and you can send a short message with your score through any app you like; if the share sheet cannot open, the message is copied to the clipboard. When you set a new record (after at least four games), iOS’s standard rating prompt may be requested once; whether it is shown is Apple’s decision, and you are under no obligation to rate."
      },
      {
        q: "I found a bug or have a suggestion. How do I report it?",
        a:
          `Write to ${links.email}. Briefly describe your device model (iPhone/iPad), your iOS version and what happened, and add a screenshot if you can. You can also send us translation mistakes and feature ideas at the same address.`
      }
    ],
    purchasesHeading: "Purchases",
    purchases: [
      {
        q: "Does the game have real-money purchases?",
        a:
          "Only one: an optional, one-time “Remove ads” purchase (turns off the full-screen ads between rounds; optional rewarded ads stay). The game is free and fully playable without it. Shop items (color palettes, board themes, block styles and permanent abilities) are bought with in-game gold, not real money (a few are unlocked by achievements); you earn gold by playing, with the daily reward, or by watching optional rewarded ads."
      },
      {
        q: "How do I remove ads? How do I restore my purchase?",
        a:
          "“Remove ads” is purchased from the Settings screen (gear icon on the main menu), its price is shown on the button, and it is tied to your Apple ID. On a new device, or after reinstalling the app, tap “Restore purchases” in Settings with the same Apple ID. These rows appear only once the App Store has returned the product information: if you do not see them, check your internet connection and reopen the game. Refund requests are handled by Apple: reportaproblem.apple.com."
      },
      {
        q: "I bought something in the Shop by mistake. Can I undo it?",
        a:
          "Purchases in the Shop are confirmed with two taps. If you still bought an item by mistake, tap the “Sell” button on the Shop screen, tap the item, then tap again to confirm: you get half of its price back in gold. Default items and items unlocked by achievements cannot be sold."
      }
    ]
  }
};

/**
 * Support page for Prism Fit, the address given to the App Store as the support URL. Same skeleton as HalkaSupport
 * (contact, response time, privacy link) plus an FAQ and a purchases section; the game has no page of its own
 * yet, so its name in the breadcrumb is plain text. The FAQ describes the game as shipped (menu names, game modes,
 * ad rules, Game Center rankings, the "Remove ads" purchase, in-game gold shop): when those change, update the
 * Turkish and English copy above together.
 */
export function PrismFitSupport({ locale }: { locale: Locale }) {
  const t = prismFitCopy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.crumbGames}</Link>
          <span>/</span>
          <span>{t.gameName}</span>
          <span>/</span>
          <span>{t.crumbSupport}</span>
        </div>
        <h1>
          {t.supportTitle} <span className="it">{t.supportTitleIt}</span>
        </h1>
        <p className="meta">{t.supportIntro}</p>
      </header>

      <section className="feature-grid" aria-label={t.supportSectionLabel}>
        <div className="channel-card">
          <span className="label">{t.supportDeveloper}</span>
          <h3>{t.supportDeveloperName}</h3>
          <p>{t.supportDeveloperText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <a className="link" href={`https://${links.domain}`} target="_blank" rel="noreferrer">
            {links.domain}
          </a>
        </div>

        <div className="channel-card">
          <span className="label">{t.supportResponse}</span>
          <h3>{t.supportResponseHeading}</h3>
          <p>{t.supportResponseText}</p>
        </div>

        <div className="channel-card">
          <span className="label">{t.privacyCta}</span>
          <h3>{t.privacyCta}</h3>
          <p>{t.supportPrivacyText}</p>
          <Link className="link" href={`/${locale}/games/prismfit/privacy/`}>
            {t.privacyCta} →
          </Link>
        </div>
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.faqHeading}</h2>
        {t.faq.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.purchasesHeading}</h2>
        {t.purchases.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

const tuglaCopy = {
  tr: {
    crumbHome: "Anasayfa",
    crumbGames: "Oyunlar",
    gameName: "Brick Ricochet",
    crumbSupport: "Destek",
    supportTitle: "Destek",
    supportTitleIt: "Kanalları",
    supportIntro:
      "Brick Ricochet ile ilgili bir sorununuz, öneriniz ya da geri bildiriminiz varsa bize yazın. Sık sorulan soruların yanıtlarını aşağıda bulabilirsiniz.",
    supportSectionLabel: "Destek kanalları",
    supportDeveloper: "Geliştirici",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Yazarken cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve yaşadığınız sorunu kısaca belirtin; mümkünse ekran görüntüsü ekleyin.",
    supportResponse: "Yanıt Süresi",
    supportResponseHeading: "Yanıt süresi",
    supportResponseText: "Talepler iş günleri içinde, genellikle aynı gün değerlendirilir.",
    privacyCta: "Gizlilik",
    supportPrivacyText:
      "Brick Ricochet hesap gerektirmez ve ilerlemenizi yalnızca cihazınızda saklar; reklamları Google AdMob gösterir. Ayrıntılar için gizlilik sayfasına bakın.",
    faqHeading: "Sık sorulan sorular",
    faq: [
      {
        q: "Oynamak için hesap açmam gerekir mi?",
        a:
          "Hayır. Oyunda hesap, kayıt ya da giriş yoktur; indirip hemen oynayabilirsiniz. Yalnızca dünya sıralaması için, isteğe bağlı olarak cihazınızın Game Center hesabı kullanılır."
      },
      {
        q: "Nişan alıp atış nasıl yapılır? Tuğlalar, +1 top, lazer ve bomba ne işe yarar?",
        a:
          "Ekranda herhangi bir yere basın ve parmağınızı aşağı çekin (sapan gibi): toplar, çektiğinizin ters yönüne fırlar. Parmağınızı bırakınca atış yapılır; çok kısa bir çekme atışı iptal eder. Nişan çizgisi ilk çarpışmayı ve yansımayı gösterir. Topların her çarpışması tuğlanın üzerindeki sayıyı bir azaltır; sayı sıfırlanınca tuğla kırılır. Her turdan sonra tuğlalar bir sıra aşağı iner; bir tuğla en alt satırdan taşarsa oyun biter ve skorunuz ulaştığınız tur olur. Her satırda bir “+1 top” bulunur: toplarsanız sonraki turlarda bir top fazla atarsınız. Lazer bir satıra ya da sütuna, bomba çevresindeki 3x3’lük alana hasar verir; altınlar mağaza için birikir; üçgen tuğlalar topları 45 derece yansıtır."
      },
      {
        q: "Atışı hızlandırabilir ya da topları geri çağırabilir miyim?",
        a:
          "Evet. Toplar uçarken sağ alttaki hız düğmesine dokunarak atışı x2 ve x3 hızlandırabilirsiniz (tur bitince x1’e dönülür). Tur birkaç saniyeden uzun sürerse sol altta “Geri çağır” düğmesi belirir: uçan topları hemen geri indirir. Sağ üstteki düğmeyle oyunu duraklatabilirsiniz."
      },
      {
        q: "İlerlemem nerede saklanıyor? Uygulamayı silersem ya da yeni cihaza geçersem ne olur?",
        a:
          "En yüksek skorunuz, altınınız, mağazadan aldıklarınız, başarımlarınız ve ayarlarınız yalnızca cihazınızda saklanır; bir hesaba ya da sunucuya bağlı değildir. Uygulamayı silerseniz bu veriler de silinir ve cihaz yedeğinden geri yükleme dışında geri getirilemez. İlerlemeyi bir cihazdan diğerine aktaran bir düğme yoktur: yeni cihazı eski cihazınızın yedeğinden (iCloud ya da bilgisayar) kurarsanız, uygulamanın verileri yedeğe dahil edildiği ölçüde ilerlemeniz de gelebilir; bunu garanti edemeyiz. Uygulamayı yeni cihaza sıfırdan indirirseniz ilerleme gelmez."
      },
      {
        q: "Yarım bıraktığım oyuna ne olur?",
        a:
          "Yarım kalan oyun, havadaki toplarla birlikte kaydedilir; iOS uygulamayı arka planda kapatsa bile kaybolmaz. Uygulama arka plana geçince oyun kendiliğinden duraklar. Ana menüde “Devam et” ile kaldığınız yerden sürdürebilir ya da “Yeni oyun” ile baştan başlayabilirsiniz."
      },
      {
        q: "Oyun bitince nasıl devam ederim? Altınla devam ile reklamla devam arasındaki fark ne?",
        a:
          "Oyun bitince oyun başına bir kez devam edebilirsiniz: “Devam et” düğmesi altın harcar (bedeli düğmenin üzerinde yazar), “Devam et · Reklam izle” düğmesi ise ücretsizdir (kısa bir reklam izlersiniz). İkisi aynı hakkı kullanır; biri kullanılınca diğeri kalkar. Devam edince en alttaki satırlar temizlenir ve oyun sürer. Mağazadan “Bedava ikinci şans” yeteneğini aldıysanız her oyundaki bir devam hakkı zaten bedavadır; bu durumda reklamlı devam düğmesi görünmez."
      },
      {
        q: "Sesi, titreşimi ya da dili nasıl değiştiririm?",
        a:
          "Ana menünün altındaki dişli simgesine dokunarak Ayarlar’ı açın. Ses ve Titreşim çubuklarıyla seviyeyi ayarlayabilir, çubuğu en sola çekerek kapatabilirsiniz. Brick Ricochet cihazınızın diliyle açılır; cihaz diliniz desteklenmiyorsa İngilizce kullanılır. Dili değiştirmek için Ayarlar’daki Dil listesinden istediğiniz dili seçin; seçiminiz kaydedilir. Oyun 73 dilde sunulur."
      },
      {
        q: "Neden reklam görüyorum? Reklamlar nasıl çalışıyor?",
        a:
          "Brick Ricochet ücretsizdir ve reklamlarla desteklenir; reklamları Google AdMob gösterir. Ödüllü reklamlar isteğe bağlıdır: yalnızca “Reklam izle” yazan ya da oynat (▶) simgesi taşıyan bir düğmeye dokunursanız açılır ve karşılığında oyun sonunda ücretsiz devam hakkı, oyunda kazandığınız altını ikiye katlama (×2) ya da mağazada bedava altın verir; ×2 yalnızca oyunda yeterince altın kazandıysanız çıkar, mağazadaki bedava altının ise bekleme süresi ve günlük sınırı vardır. Oyunlar arasında, oyun bitince yeni oyuna geçerken seyrek olarak tam ekran reklam çıkabilir; oyun sırasında hiçbir zaman reklam gösterilmez. Ödüllü reklam hazır değilse (örneğin internet yokken) ilgili düğmeler görünmez ve oyun etkilenmez."
      },
      {
        q: "Reklam onay formunu ya da izleme tercihimi nasıl yeniden açarım?",
        a:
          "Avrupa Ekonomik Alanı, Birleşik Krallık ve benzeri bölgelerde Google’ın onay formu gösterilir. Tercihinizi sonradan değiştirmek için oyunda Ayarlar › Gizlilik ayarları düğmesine dokunun; bu düğme yalnızca onay gerektiren bölgelerde görünür. iOS’taki izleme iznini ise cihazınızın Ayarlar › Gizlilik ve Güvenlik › İzleme bölümünden istediğiniz zaman değiştirebilirsiniz; izin vermezseniz reklamlar kişiselleştirilmez, oyun aynen çalışır. Ayrıntılar için gizlilik sayfasına bakın."
      },
      {
        q: "Dünya skor tablosuna nasıl katılırım? Skorum neden görünmüyor?",
        a:
          "Skor Tablosu ekranı bu cihazdaki en iyi oyunlarınızı gösterir. Dünya sıralaması Apple Game Center üzerinden çalışır: iPhone ya da iPad’inizde Game Center’a giriş yaptıysanız en yüksek skorunuz Apple’a gönderilir ve Skor Tablosu ekranındaki “Dünya sıralaması” düğmesi Game Center sıralamasını açar. Giriş yapmadıysanız bu düğme görünmez; iOS Ayarlar’dan Game Center’a giriş yapın, bekleyen rekorunuz giriş yapınca gönderilir."
      },
      {
        q: "Bir hata buldum ya da önerim var. Nasıl bildirebilirim?",
        a:
          `${links.email} adresine yazın. Cihaz modelinizi (iPhone/iPad), iOS sürümünüzü ve ne olduğunu kısaca anlatın; mümkünse ekran görüntüsü ekleyin. Çeviri hatalarını ve görmek istediğiniz özellikleri de aynı adrese iletebilirsiniz.`
      }
    ],
    purchasesHeading: "Mağaza",
    purchases: [
      {
        q: "Oyunda gerçek parayla satın alma var mı? Altın nasıl kazanılır?",
        a:
          "Şu anda yok. Brick Ricochet ücretsizdir ve gerçek parayla satın alma sunmaz. Mağazadaki toplar, tuğla renk paletleri, arka plan temaları ve kalıcı yetenekler (uzun nişan, mıknatıs, bedava ikinci şans, altın bonusu) oyun içi altınla alınır. Altın; tamamladığınız turlardan, topladığınız altın nesnelerinden, başarımlardan, günlük ödülden ya da isteğe bağlı reklam izleyerek kazanılır."
      },
      {
        q: "Mağazadan yanlışlıkla bir ürün aldım. Geri alabilir miyim?",
        a:
          "Mağazada satın alma iki dokunuşla onaylanır. Yine de yanlışlıkla aldıysanız Mağaza ekranındaki “Sat” düğmesine, ardından ürüne dokunup tekrar dokunarak onaylayın: ürünü yarı fiyatına geri satmış olursunuz. Varsayılan ürünler ve başarımla açılan ürünler satılamaz."
      }
    ]
  },
  en: {
    crumbHome: "Home",
    crumbGames: "Games",
    gameName: "Brick Ricochet",
    crumbSupport: "Support",
    supportTitle: "Support",
    supportTitleIt: "Channels",
    supportIntro:
      "If you have a problem, a suggestion or feedback about Brick Ricochet, write to us. You will find answers to frequently asked questions below.",
    supportSectionLabel: "Support channels",
    supportDeveloper: "Developer",
    supportDeveloperName: "Mehmet Gümrah",
    supportDeveloperText:
      "Please mention your device model (iPhone/iPad), your iOS version and a short description of the problem; add a screenshot if you can.",
    supportResponse: "Response Time",
    supportResponseHeading: "Response time",
    supportResponseText: "Requests are reviewed during business days, usually within the same day.",
    privacyCta: "Privacy",
    supportPrivacyText:
      "Brick Ricochet needs no account and keeps your progress only on your device; ads are served by Google AdMob. See the privacy page for details.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Do I need an account to play?",
        a:
          "No. Brick Ricochet has no accounts, sign-up or login; download it and play right away. Your device’s Game Center account is used only for the world ranking, and only if you choose to."
      },
      {
        q: "How do I aim and shoot? What do the bricks, +1 ball, laser and bomb do?",
        a:
          "Press anywhere on the screen and pull your finger down (like a slingshot): the balls fly in the opposite direction of your pull. Let go to shoot; a very short pull cancels the shot. The aim line shows the first hit and bounce. Every time a ball hits a brick, the number on it goes down by one; at zero the brick breaks. After each turn all bricks move down a row; if a brick overflows the bottom row, the game is over and your score is the round you reached. Every row has a “+1 ball” pickup: collect it and you fire one more ball in later rounds. A laser damages a row or column, a bomb damages the 3x3 area around it, coins pile up for the shop, and triangle bricks bounce balls at 45 degrees."
      },
      {
        q: "Can I speed up the shots or recall my balls?",
        a:
          "Yes. While the balls are flying, tap the speed button at the bottom right to fast-forward the shot to x2 and x3 (it returns to x1 when the round ends). If a round takes longer than a few seconds, a “Recall” button appears at the bottom left: it brings the flying balls back at once. You can pause the game with the button at the top right."
      },
      {
        q: "Where is my progress stored? What happens if I delete the app or switch devices?",
        a:
          "Your best score, gold, shop items, achievements and settings are stored only on your device; they are not tied to an account or a server. If you delete the app, this data is deleted too and cannot be recovered except by restoring a device backup. There is no button to move progress from one device to another: if you set up a new device from your old device’s backup (iCloud or a computer), your progress may come along to the extent the app’s data is included in that backup, but we cannot guarantee it. If you simply download the app on the new device, you start from scratch."
      },
      {
        q: "What happens to a game I leave unfinished?",
        a:
          "An unfinished game is saved together with the balls in the air; it is not lost even if iOS closes the app in the background. The game pauses by itself when the app goes to the background. From the main menu, tap “Continue” to pick up where you left off, or “New game” to start over."
      },
      {
        q: "How do I continue after the game ends? What is the difference between continuing with gold and with an ad?",
        a:
          "When the game ends you can continue once per game: the “Continue” button spends gold (the cost is shown on the button), while the “Continue · Watch ad” button is free (you watch a short ad). Both use the same chance; once one is used the other disappears. After you continue, the bottom rows are cleared and the game goes on. If you have bought the “Free second chance” ability in the shop, one continue per game is already free; in that case the continue-with-ad button is hidden."
      },
      {
        q: "How do I change the sound, vibration or language?",
        a:
          "Tap the gear icon at the bottom of the main menu to open Settings. Use the Sound and Vibration sliders to set the level, or drag a slider all the way to the left to turn it off. Brick Ricochet opens in your device’s language, or in English if your language is not supported. To change it, pick a language from the Language list in Settings; your choice is saved. The game is available in 73 languages."
      },
      {
        q: "Why do I see ads? How do they work?",
        a:
          "Brick Ricochet is free and supported by ads, which are served by Google AdMob. Rewarded ads are optional: they open only if you tap a button labelled “Watch ad” or marked with a play (▶) icon, and in return give you a free continue when a game ends, double the gold you earned in a game (×2) or free gold in the shop; ×2 is offered only if you earned enough gold in the game, and the shop’s free gold has a waiting time and a daily limit. An occasional full-screen ad may appear between games, when a game has ended and you start a new one; no ads are ever shown during play. If a rewarded ad is not ready (for example when you are offline), the related buttons are hidden and the game is not affected."
      },
      {
        q: "How do I reopen the ad consent form or change my tracking choice?",
        a:
          "In the European Economic Area, the United Kingdom and similar regions, Google’s consent form is shown. To change your choice later, tap Settings › Privacy settings in the game; this button appears only in regions where consent is required. You can change the iOS tracking permission at any time under your device’s Settings › Privacy & Security › Tracking; if you do not allow tracking, ads are not personalized and the game works exactly the same. See the privacy page for details."
      },
      {
        q: "How do I join the world leaderboard? Why is my score missing?",
        a:
          "The Leaderboard screen shows your best games on this device. The world ranking runs on Apple Game Center: if you are signed in to Game Center on your iPhone or iPad, your best score is submitted to Apple and the “World ranking” button on the Leaderboard screen opens the Game Center ranking. If you are not signed in, that button is hidden; sign in to Game Center in iOS Settings and your pending record is submitted once you do."
      },
      {
        q: "I found a bug or have a suggestion. How do I report it?",
        a:
          `Write to ${links.email}. Briefly describe your device model (iPhone/iPad), your iOS version and what happened, and add a screenshot if you can. You can also send us translation mistakes and feature ideas at the same address.`
      }
    ],
    purchasesHeading: "Shop",
    purchases: [
      {
        q: "Does the game have real-money purchases? How do I earn gold?",
        a:
          "Not at the moment. Brick Ricochet is free and offers no real-money purchases. Balls, brick color palettes, background themes and permanent abilities (long aim, magnet, free second chance, gold boost) in the shop are bought with in-game gold. You earn gold from the rounds you complete, from the coins you collect, through achievements, with the daily reward, or by watching an optional ad."
      },
      {
        q: "I bought something in the shop by mistake. Can I get it back?",
        a:
          "Purchases in the shop are confirmed with two taps. If you still bought something by mistake, tap the “Sell” button on the Shop screen, then tap the item and tap again to confirm: you sell it back for half its price. Default items and items unlocked by achievements cannot be sold."
      }
    ]
  }
};

/**
 * Support page for Brick Ricochet, the address given to the App Store as the support URL.
 * Same skeleton as GezegenSupport (three cards) plus the FAQ and shop sections; the game has no page of its own yet,
 * so its name in the breadcrumb is plain text. The FAQ describes the game as shipped (aiming, speed and recall,
 * continue, ad rules, Game Center, in-game gold shop; there are no real-money purchases): when those change, update
 * the Turkish and English copy above together.
 */
export function TuglaSupport({ locale }: { locale: Locale }) {
  const t = tuglaCopy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.crumbGames}</Link>
          <span>/</span>
          <span>{t.gameName}</span>
          <span>/</span>
          <span>{t.crumbSupport}</span>
        </div>
        <h1>
          {t.supportTitle} <span className="it">{t.supportTitleIt}</span>
        </h1>
        <p className="meta">{t.supportIntro}</p>
      </header>

      <section className="feature-grid" aria-label={t.supportSectionLabel}>
        <div className="channel-card">
          <span className="label">{t.supportDeveloper}</span>
          <h3>{t.supportDeveloperName}</h3>
          <p>{t.supportDeveloperText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <a className="link" href={`https://${links.domain}`} target="_blank" rel="noreferrer">
            {links.domain}
          </a>
        </div>

        <div className="channel-card">
          <span className="label">{t.supportResponse}</span>
          <h3>{t.supportResponseHeading}</h3>
          <p>{t.supportResponseText}</p>
        </div>

        <div className="channel-card">
          <span className="label">{t.privacyCta}</span>
          <h3>{t.privacyCta}</h3>
          <p>{t.supportPrivacyText}</p>
          <Link className="link" href={`/${locale}/games/tugla/privacy/`}>
            {t.privacyCta} →
          </Link>
        </div>
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.faqHeading}</h2>
        {t.faq.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="doc-section" style={{ marginTop: "clamp(2rem, 5vw, 3.5rem)" }}>
        <h2>{t.purchasesHeading}</h2>
        {t.purchases.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
