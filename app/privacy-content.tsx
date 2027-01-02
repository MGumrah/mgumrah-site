import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "./locale";

/**
 * Shared skeleton for the app privacy pages — breadcrumb, kicker, heading,
 * language toggle and the doc-section wrapper. Each locale's legal prose is
 * passed as `children` so the (rarely changing, language-specific) policy text
 * stays in its own route file untouched. The `app` slug selects the header copy
 * and drives the breadcrumb / language-toggle links, so a single skeleton serves
 * every app's privacy page.
 */

/**
 * One entry per policy document, not per app: an app may need a second policy
 * that is true of one build and not the others. `routes` below is what keeps
 * such an entry pointing at its parent app rather than at a page of its own.
 */
export type PrivacyApp =
  | "teknosales"
  | "teknoportal"
  | "teknoportal-microsoft-store"
  | "tomar"
  | "gezegen"
  | "gumrahsaha"
  | "prismfit"
  | "tugla"
  | "halka"
  | "minikparmak"
  | "arena2d"
  | "arena2d-delete-account"
  | "arena2d-terms";

type PrivacyCopy = {
  name: string;
  intro: string;
  lastUpdated: string;
  /** Replaces the generic "Privacy Policy" H1 when a document must name itself. */
  heading?: string;
  /** Replaces the final breadcrumb, for the same reason. */
  crumb?: string;
};

/**
 * Which app page a document sits under and which segment it occupies there.
 * Everything defaults to `<app slug>/privacy`; the Microsoft Store edition is a
 * second Tekno Portal policy rather than a second app, so it keeps the Tekno
 * Portal breadcrumb and takes its own segment beside the general one.
 *
 * Games live under `/games/`, not `/apps/`, so a game's `section` says so and
 * the breadcrumb and language toggle follow. `noDetailPage` keeps the name in
 * the breadcrumb as plain text while a game has no page of its own to link to —
 * drop it the day `/games/<slug>/` exists.
 */
const routes: Record<
  PrivacyApp,
  { app: string; segment: string; section?: "apps" | "games"; noDetailPage?: boolean }
> = {
  teknosales: { app: "teknosales", segment: "privacy" },
  teknoportal: { app: "teknoportal", segment: "privacy" },
  "teknoportal-microsoft-store": { app: "teknoportal", segment: "privacy-microsoft-store" },
  tomar: { app: "tomar", segment: "privacy" },
  gezegen: { app: "gezegen", segment: "privacy", section: "games", noDetailPage: true },
  gumrahsaha: { app: "gumrahsaha", segment: "privacy" },
  prismfit: { app: "prismfit", segment: "privacy", section: "games", noDetailPage: true },
  tugla: { app: "tugla", segment: "privacy", section: "games", noDetailPage: true },
  halka: { app: "halka", segment: "privacy", section: "games", noDetailPage: true },
  minikparmak: { app: "minikparmak", segment: "privacy", section: "games", noDetailPage: true },
  arena2d: { app: "arena2d", segment: "privacy", section: "games", noDetailPage: true },
  "arena2d-delete-account": { app: "arena2d", segment: "delete-account", section: "games", noDetailPage: true },
  "arena2d-terms": { app: "arena2d", segment: "terms", section: "games", noDetailPage: true }
};

const apps: Record<PrivacyApp, Record<Locale, PrivacyCopy>> = {
  teknosales: {
    tr: {
      name: "Tekno Satış",
      intro:
        "Tekno Satış B2B mobil uygulaması için geçerlidir. iOS ve Android sürümleri aynı veri işleme prensiplerini kullanır.",
      lastUpdated: "Son güncelleme: Aralık 2026"
    },
    en: {
      name: "Tekno Sales",
      intro:
        "Applies to the Tekno Satış B2B mobile application. The iOS and Android versions follow the same data processing principles.",
      lastUpdated: "Last updated: December 2026"
    }
  },
  teknoportal: {
    tr: {
      name: "Tekno Portal",
      intro:
        "Tekno Portal B2B müşteri uygulaması için geçerlidir. iOS, Android ve Windows sürümleri aynı veri işleme prensiplerini kullanır. Uygulama yalnızca Tekno İklimlendirme müşterilerinin kendi hesap verilerine erişmesi için tasarlanmıştır.",
      lastUpdated: "Yürürlük tarihi: 17 Ağustos 2026"
    },
    en: {
      name: "Tekno Portal",
      intro:
        "Applies to the Tekno Portal B2B customer application. The iOS, Android, and Windows versions follow the same data processing principles. The app is designed solely for Tekno İklimlendirme customers to access their own account data.",
      lastUpdated: "Effective date: 17 August 2026"
    }
  },
  "teknoportal-microsoft-store": {
    tr: {
      name: "Tekno Portal",
      heading: "Microsoft Store Sürümü Gizlilik Politikası",
      crumb: "Gizlilik (Microsoft Store)",
      intro:
        "Yalnızca Tekno Portal’ın Microsoft Store’dan kurulan Windows sürümü için geçerlidir. Bu sürümde kart ile ödeme ve IBAN girişi bulunmaz. iOS, Android ve şirket tarafından doğrudan dağıtılan Windows sürümleri için genel gizlilik politikası geçerlidir.",
      lastUpdated: "Yürürlük tarihi: 27 Ağustos 2026"
    },
    en: {
      name: "Tekno Portal",
      heading: "Microsoft Store Edition Privacy Policy",
      crumb: "Privacy (Microsoft Store)",
      intro:
        "Applies only to the Windows version of Tekno Portal installed from the Microsoft Store. That version has no card payment and no IBAN entry. The general privacy policy applies to the iOS and Android versions and to the Windows version distributed directly by the company.",
      lastUpdated: "Effective date: 27 August 2026"
    }
  },
  tomar: {
    tr: {
      name: "Tomar",
      intro:
        "Tomar PDF uygulamasının Windows, Mac, iPhone, iPad ve Android sürümleri için geçerlidir. Belgeleriniz cihazınızda işlenir; yalnızca iPhone, iPad ve Android’deki isteğe bağlı yapay zekayı kullanırsanız belgenin yazısı seçtiğiniz hizmete gönderilir.",
      lastUpdated: "Yürürlük tarihi: 2 Ocak 2027"
    },
    en: {
      name: "Tomar",
      intro:
        "Applies to the Tomar PDF app on Windows, Mac, iPhone, iPad and Android. Your documents are processed on your device; document text is sent to the service you choose only if you use the optional AI feature on iPhone, iPad or Android.",
      lastUpdated: "Effective date: 2 January 2027"
    }
  },
  gezegen: {
    tr: {
      name: "Gezegen",
      intro:
        "Gezegen oyunu (iOS ve iPadOS) için geçerlidir; App Store’da “Gezegen: Planet Merge” adıyla yayımlanır. Hesap gerekmez; ilerlemeniz ve ayarlarınız yalnızca kendi cihazınızda saklanır. Oyun reklam içerir: reklamları Google AdMob sunar ve bu sırada Google sınırlı veri toplayabilir.",
      lastUpdated: "Yürürlük tarihi: 5 Ekim 2026"
    },
    en: {
      name: "Gezegen",
      intro:
        "Applies to the Gezegen game (iOS and iPadOS), published on the App Store as “Gezegen: Planet Merge”. No account is required; your progress and settings are stored only on your own device. The game contains ads: they are served by Google AdMob, which may collect limited data while doing so.",
      lastUpdated: "Effective date: 5 October 2026"
    }
  },
  gumrahsaha: {
    tr: {
      name: "Gümrah Saha",
      intro:
        "Gümrah Saha saha satış uygulamasının iOS sürümü için geçerlidir. Uygulama çok firmalıdır: çalıştığınız işletmenin kendi sunucu kurulumuna bağlanır. Verileriniz geliştiriciye değil, o işletmenin sunucusuna gider; uygulamada üçüncü taraf reklam, izleme ya da analitik bulunmaz.",
      lastUpdated: "Yürürlük tarihi: 7 Eylül 2026"
    },
    en: {
      name: "Gümrah Saha",
      intro:
        "Applies to the iOS version of the Gümrah Saha field sales application. The app is multi-tenant: it connects to the server installation run by the business you work for. Your data goes to that business’s server, not to the developer, and the app contains no third-party advertising, tracking, or analytics.",
      lastUpdated: "Effective date: 7 September 2026"
    }
  },
  prismfit: {
    tr: {
      name: "Prism Fit",
      intro:
        "Prism Fit oyunu (iOS ve iPadOS) için geçerlidir; App Store’da “Prism Fit Blocks” adıyla yayımlanır. Hesap gerekmez; ilerlemeniz ve ayarlarınız yalnızca kendi cihazınızda saklanır. Oyun reklam içerir: reklamları Google AdMob sunar ve bu sırada Google sınırlı veri toplayabilir.",
      lastUpdated: "Yürürlük tarihi: 7 Ekim 2026"
    },
    en: {
      name: "Prism Fit",
      intro:
        "Applies to the Prism Fit game (iOS and iPadOS), published on the App Store as “Prism Fit Blocks”. No account is required; your progress and settings are stored only on your own device. The game contains ads: they are served by Google AdMob, which may collect limited data while doing so.",
      lastUpdated: "Effective date: 7 October 2026"
    }
  },
  tugla: {
    tr: {
      name: "Brick Ricochet",
      intro:
        "Brick Ricochet oyunu (iOS ve iPadOS) için geçerlidir. Hesap gerekmez; ilerlemeniz ve ayarlarınız yalnızca kendi cihazınızda saklanır. Oyun reklam içerir: reklamları Google AdMob sunar ve bu sırada Google sınırlı veri toplayabilir.",
      lastUpdated: "Yürürlük tarihi: 7 Ekim 2026"
    },
    en: {
      name: "Brick Ricochet",
      intro:
        "Applies to the Brick Ricochet game (iOS and iPadOS). No account is required; your progress and settings are stored only on your own device. The game contains ads: they are served by Google AdMob, which may collect limited data while doing so.",
      lastUpdated: "Effective date: 7 October 2026"
    }
  },
  halka: {
    tr: {
      name: "Halka",
      intro:
        "Halka oyunu (iOS, iPadOS ve Android; 1.1 ve sonraki sürümler) için geçerlidir; App Store ve Google Play’de “Halka Rush” adıyla yayımlanır. Hesap gerekmez; ilerlemeniz ve ayarlarınız yalnızca kendi cihazınızda saklanır. Oyun reklam içerir: reklamları Google AdMob sunar ve bu sırada Google sınırlı veri toplayabilir.",
      lastUpdated: "Yürürlük tarihi: 22 Aralık 2026"
    },
    en: {
      name: "Halka",
      intro:
        "Applies to the Halka game (iOS, iPadOS and Android, version 1.1 and later), published on the App Store and Google Play as “Halka Rush”. No account is required; your progress and settings are stored only on your own device. The game contains ads: they are served by Google AdMob, which may collect limited data while doing so.",
      lastUpdated: "Effective date: 22 December 2026"
    }
  },
  minikparmak: {
    tr: {
      name: "MinikParmak",
      intro:
        "MinikParmak çocuk uygulaması (Android, iPhone ve iPad) için geçerlidir. Hesap, reklam ve satın alma yoktur; ayarlar ve fotoğraflar yalnızca kendi cihazınızda kalır.",
      lastUpdated: "Yürürlük tarihi: 27 Aralık 2026"
    },
    en: {
      name: "MinikParmak",
      intro:
        "Applies to the MinikParmak children’s app (Android, iPhone and iPad). There is no account, advertising or purchase; settings and photos stay only on your own device.",
      lastUpdated: "Effective date: 27 December 2026"
    }
  },
  arena2d: {
    tr: {
      name: "Baron’s City",
      intro:
        "Baron’s City oyunu (iPhone, iPad ve Android) için geçerlidir; test sürümleri dahil App Store ve Google Play üzerinden “Baron’s City” adıyla dağıtılır. Hesap açmadan oynanır, reklam yoktur, isteğe bağlı satın alma vardır. Android’de isteğe bağlı çevrimiçi özellikler bulunur.",
      lastUpdated: "Yürürlük tarihi: 24 Aralık 2026"
    },
    en: {
      name: "Baron’s City",
      intro:
        "Applies to the Baron’s City game (iPhone, iPad and Android), distributed as “Baron’s City” through the App Store and Google Play, including test versions. It can be played without an account, has no ads and has optional purchases. The Android version has optional online features.",
      lastUpdated: "Effective date: 24 December 2026"
    }
  },
  "arena2d-delete-account": {
    tr: {
      name: "Baron’s City",
      heading: "Hesap ve Veri Silme",
      crumb: "Hesap silme",
      intro: "Baron’s City çevrimiçi hesabınızı ve sunucudaki verilerinizi buradaki yollarla silebilirsiniz.",
      lastUpdated: "Son güncelleme: 24 Aralık 2026"
    },
    en: {
      name: "Baron’s City",
      heading: "Account and Data Deletion",
      crumb: "Delete account",
      intro: "Here is how to delete your Baron’s City online account and the data on our server.",
      lastUpdated: "Last updated: 24 December 2026"
    }
  },
  "arena2d-terms": {
    tr: {
      name: "Baron’s City",
      heading: "Kullanım Koşulları",
      crumb: "Koşullar",
      intro: "Baron’s City’nin çevrimiçi özelliklerini kullanırken uyulacak kurallar.",
      lastUpdated: "Yürürlük tarihi: 24 Aralık 2026"
    },
    en: {
      name: "Baron’s City",
      heading: "Terms of Use",
      crumb: "Terms",
      intro: "The rules for using the online features of Baron’s City.",
      lastUpdated: "Effective date: 24 December 2026"
    }
  }
};

const ui = {
  tr: {
    crumbHome: "Anasayfa",
    crumbApps: "Uygulamalar",
    crumbGames: "Oyunlar",
    crumbPrivacy: "Gizlilik",
    heading: "Gizlilik Politikası",
    langAria: "Dil seçenekleri"
  },
  en: {
    crumbHome: "Home",
    crumbApps: "Apps",
    crumbGames: "Games",
    crumbPrivacy: "Privacy",
    heading: "Privacy Policy",
    langAria: "Language options"
  }
};

export default function PrivacyDocument({
  locale,
  app,
  children
}: {
  locale: Locale;
  app: PrivacyApp;
  children: ReactNode;
}) {
  const t = ui[locale];
  const a = apps[app][locale];
  const route = routes[app];
  const section = route.section ?? "apps";

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="breadcrumb">
          <Link href={`/${locale}/`}>{t.crumbHome}</Link>
          <span>/</span>
          <Link href={`/${locale}/${section}/`}>{section === "games" ? t.crumbGames : t.crumbApps}</Link>
          <span>/</span>
          {route.noDetailPage ? (
            <span>{a.name}</span>
          ) : (
            <Link href={`/${locale}/${section}/${route.app}/`}>{a.name}</Link>
          )}
          <span>/</span>
          <span>{a.crumb ?? t.crumbPrivacy}</span>
        </div>
        <p className="kicker">
          <span className="dot" />
          {a.name}
        </p>
        <h1>{a.heading ?? t.heading}</h1>
        <p className="meta">{a.intro}</p>
        <p className="meta subtle">{a.lastUpdated}</p>
        <div className="actions-row" aria-label={t.langAria}>
          <Link className={locale === "tr" ? "btn primary" : "btn"} href={`/tr/${section}/${route.app}/${route.segment}/`}>
            Türkçe
          </Link>
          <Link className={locale === "en" ? "btn primary" : "btn"} href={`/en/${section}/${route.app}/${route.segment}/`}>
            English
          </Link>
        </div>
      </header>

      <article className="doc-section">{children}</article>
    </main>
  );
}
