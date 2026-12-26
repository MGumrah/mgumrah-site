import Link from "next/link";
import type { Locale } from "./locale";
import { links } from "./site-config";

/** Support page for MinikParmak, the support URL given to the App Store. Same skeleton as the other games' pages. */
const copy = {
  tr: {
    home: "Anasayfa",
    games: "Oyunlar",
    support: "Destek",
    titleIt: "Kanalları",
    intro:
      "MinikParmak ile ilgili yaşadığınız bir sorun, öneriniz ya da merak ettiğiniz bir şey varsa bize yazın. Sık sorulan soruların yanıtları aşağıda.",
    sectionLabel: "Destek kanalları",
    developer: "Geliştirici",
    developerText:
      "Yazarken cihaz modelinizi, uygulamanın dilini ve sorun yaşadığınız oyunun adını belirtin; mümkünse ekran görüntüsü ekleyin.",
    response: "Yanıt süresi",
    responseText: "İletiler iş günleri içinde okunur ve yanıtlanır.",
    privacy: "Gizlilik",
    privacyText: "Uygulama sizin ve çocuğunuzun hiçbir bilgisini toplamaz. Ayrıntılar gizlilik sayfasında.",
    faqHeading: "Sık sorulan sorular",
    faq: [
      {
        q: "Ayarları nasıl açarım?",
        a: "Ana ekranda sağ üstteki dişli simgesini üç saniye basılı tutun, sonra yazıyla istenen rakamlara dokunun. Çocuklar yanlışlıkla giremesin diye böyledir."
      },
      {
        q: "Oyundan nasıl çıkarım?",
        a: "Oyundaki ev simgesini basılı tutun; ana ekrana dönersiniz."
      },
      {
        q: "Uygulama neden “bitti” diyor?",
        a: "Günlük oyun süresi dolmuştur; başlangıçta 15 dakikadır. Ayarlardan 5 ile 30 dakika arasında seçebilirsiniz."
      },
      {
        q: "Çocuğumun yaşına göre oyunları nasıl seçerim?",
        a: "Ayarlarda dört yaş grubu vardır: 1-2, 2-3, 3-4 ve 4-5 yaş. Her grubun kendi oyunları ve üç zorluk basamağı bulunur. İstemediğiniz oyunları gizleyebilirsiniz."
      },
      {
        q: "Dili değiştirdim ama ses gelmiyor. Ne yapmalıyım?",
        a: "Android’de Türkçe ve İngilizce dışındaki seslendirmeler bir kez iner. Cihaz internete bağlıyken ayarlardaki dil bölümüne bakın; indirme durumu orada yazar, gerekirse yeniden deneyebilirsiniz. İndikten sonra internet gerekmez."
      },
      {
        q: "Aile albümündeki fotoğraflar nereye gidiyor?",
        a: "Hiçbir yere. Fotoğraflar ve ses kayıtları yalnızca sizin cihazınızda durur; ayarlardan silebilirsiniz."
      },
      {
        q: "Reklam ya da satın alma var mı?",
        a: "Hayır. Uygulama tamamen ücretsizdir; reklam, satın alma ve kilitli oyun yoktur."
      }
    ]
  },
  en: {
    home: "Home",
    games: "Games",
    support: "Support",
    titleIt: "Channels",
    intro:
      "If you have a problem, a suggestion or a question about MinikParmak, write to us. Answers to common questions are below.",
    sectionLabel: "Support channels",
    developer: "Developer",
    developerText:
      "Please include your device model, the app language and the name of the game you had trouble with; a screenshot helps.",
    response: "Response time",
    responseText: "Messages are read and answered on business days.",
    privacy: "Privacy",
    privacyText: "The app collects nothing about you or your child. Details are on the privacy page.",
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "How do I open the settings?",
        a: "On the home screen, hold the gear icon at the top right for three seconds, then tap the numbers written in words. This keeps children from opening it by accident."
      },
      {
        q: "How do I leave a game?",
        a: "Press and hold the house icon in the game to return to the home screen."
      },
      {
        q: "Why does the app say it is finished?",
        a: "The daily play time has run out; it starts at 15 minutes. You can choose between 5 and 30 minutes in the settings."
      },
      {
        q: "How do I choose games for my child’s age?",
        a: "The settings have four age groups: 1-2, 2-3, 3-4 and 4-5 years. Each has its own games and three difficulty steps. You can also hide games you do not want."
      },
      {
        q: "I changed the language but there is no voice. What should I do?",
        a: "On Android, narration other than Turkish and English is downloaded once. Connect the device to the internet and open the language section in the settings: it shows the download status and lets you try again. After that no connection is needed."
      },
      {
        q: "Where do the family album photos go?",
        a: "Nowhere. Photos and recordings stay only on your device, and you can delete them in the settings."
      },
      {
        q: "Are there ads or purchases?",
        a: "No. The app is completely free, with no ads, no purchases and no locked games."
      }
    ]
  }
} as const;

export default function MinikParmakSupport({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.home}</Link>
          <span>/</span>
          <Link href={`/${locale}/games/`}>{t.games}</Link>
          <span>/</span>
          <span>MinikParmak</span>
          <span>/</span>
          <span>{t.support}</span>
        </div>
        <h1>
          {t.support} <span className="it">{t.titleIt}</span>
        </h1>
        <p className="meta">{t.intro}</p>
      </header>

      <section className="feature-grid" aria-label={t.sectionLabel}>
        <div className="channel-card">
          <span className="label">{t.developer}</span>
          <h3>Mehmet Gümrah</h3>
          <p>{t.developerText}</p>
          <a className="link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
        </div>
        <div className="channel-card">
          <span className="label">{t.support}</span>
          <h3>{t.response}</h3>
          <p>{t.responseText}</p>
        </div>
        <div className="channel-card">
          <span className="label">MinikParmak</span>
          <h3>{t.privacy}</h3>
          <p>{t.privacyText}</p>
          <Link className="link" href={`/${locale}/games/minikparmak/privacy/`}>
            {t.privacy} →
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
    </main>
  );
}
