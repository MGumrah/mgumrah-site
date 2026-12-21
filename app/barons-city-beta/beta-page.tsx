"use client";

import Link from "next/link";
import { usePlatform } from "../use-platform";
import { links } from "../site-config";
import type { Locale } from "../locale";
import { ANDROID_GRUBU, ANDROID_PAKETI, TESTFLIGHT_DAVET } from "./ayarlar";

const TESTFLIGHT_UYGULAMASI = "https://apps.apple.com/app/testflight/id899247664";

/**
 * Grup sayfasına Google'ın giriş akışının içinden gidilir: oturum açmamış tarayıcıda (WhatsApp'tan gelen telefonda
 * olağan hâl) doğrudan grup adresi "Gruba katıl" düğmesini göstermiyor.
 */
const grupKatilma = (locale: Locale) =>
  "https://accounts.google.com/ServiceLogin?continue=" +
  encodeURIComponent(`https://groups.google.com/g/${ANDROID_GRUBU}?hl=${locale}`) +
  `&hl=${locale}`;

const copy = {
  tr: {
    kicker: "Kapalı beta",
    intro: "Oyunu yayınlanmadan önce deneyin. Telefonunuza uygun adımları izleyin.",
    soon: "Yakında",
    ios: {
      eyebrow: "iPhone ve iPad · TestFlight",
      title: "iPhone’a kurulum",
      step1Head: "TestFlight’ı kurun",
      step1Body: "Apple’ın beta uygulaması, App Store’da ücretsiz. Telefonunuzda zaten varsa bu adımı geçin.",
      step1Cta: "1 · TestFlight’ı indir",
      step2Head: "Davet linkine dokunun",
      step2Body: "TestFlight açılır; “Kabul Et”, ardından “Yükle” deyin.",
      step2Cta: "2 · Baron’s City betasını aç"
    },
    android: {
      eyebrow: "Android · Google Play kapalı test",
      title: "Android’e kurulum",
      intro: "Üç adımı da telefonunuzdaki Play Store hesabıyla ve sırayla yapın.",
      step1Head: "Test grubuna katılın",
      step1Body:
        "Google önce oturum açmanızı isteyebilir. Açılan grup sayfasında “Gruba katıl” deyin. E-posta adresinizi grubun yöneticisi (geliştirici) görür.",
      step1Cta: "1 · Test grubuna katıl",
      step2Head: "Test kullanıcısı olun",
      step2Body: "Açılan sayfada “Test kullanıcısı ol” deyin. Gruba katılmadan bu sayfa sizi kabul etmez.",
      step2Cta: "2 · Test kullanıcısı ol",
      step3Head: "Play’den yükleyin",
      step3Body: "Google Play’de “Yükle” deyin. “Bulunamadı” görürseniz birkaç dakika sonra yeniden deneyin.",
      step3Cta: "3 · Google Play’den yükle"
    },
    help: "Takıldığınız yerde yazın:",
    privacy: "Gizlilik politikası",
    langAria: "Dil seçenekleri"
  },
  en: {
    kicker: "Closed beta",
    intro: "Try the game before it is released. Follow the steps for your phone.",
    soon: "Coming soon",
    ios: {
      eyebrow: "iPhone and iPad · TestFlight",
      title: "Install on iPhone",
      step1Head: "Install TestFlight",
      step1Body: "Apple’s beta app, free on the App Store. Skip this step if you already have it.",
      step1Cta: "1 · Get TestFlight",
      step2Head: "Tap the invite link",
      step2Body: "TestFlight opens; tap “Accept”, then “Install”.",
      step2Cta: "2 · Open the Baron’s City beta"
    },
    android: {
      eyebrow: "Android · Google Play closed testing",
      title: "Install on Android",
      intro: "Do all three steps in order, with the account your phone uses on the Play Store.",
      step1Head: "Join the test group",
      step1Body:
        "Google may ask you to sign in first. Press “Join group” on the group page. The group manager (the developer) can see your email address.",
      step1Cta: "1 · Join the test group",
      step2Head: "Become a tester",
      step2Body: "Press “Become a tester” on that page. It will not accept you before you join the group.",
      step2Cta: "2 · Become a tester",
      step3Head: "Install from Play",
      step3Body: "Tap “Install” on Google Play. If it says not found, try again in a few minutes.",
      step3Cta: "3 · Install from Google Play"
    },
    help: "Stuck anywhere? Write to:",
    privacy: "Privacy policy",
    langAria: "Language options"
  }
} as const;

/** Adresi henüz olmayan düğme "Yakında" yazar ve tıklanmaz. */
function Dugme({ href, label, soon, primary }: { href: string; label: string; soon: string; primary?: boolean }) {
  if (!href) {
    return (
      <span className="btn is-soon" aria-disabled="true">
        {label} — {soon}
      </span>
    );
  }
  return (
    <a className={primary ? "btn primary" : "btn"} href={href}>
      {label}
    </a>
  );
}

function Adim({ head, body, children }: { head: string; body: string; children: React.ReactNode }) {
  return (
    <li className="tester-step">
      <p className="tester-step-head">{head}</p>
      <p className="tester-step-body">{body}</p>
      {children}
    </li>
  );
}

/**
 * iPhone'da yalnız TestFlight, Android'de yalnız Play adımları; bilgisayarda (ve JavaScript yokken) ikisi de görünür.
 */
export default function BaronsCityBeta({ locale }: { locale: Locale }) {
  const platform = usePlatform();
  const t = copy[locale];
  const grupVar = ANDROID_GRUBU !== "";

  return (
    <main className="doc container">
      <header className="doc-hdr">
        <div className="app-hero beta-hero">
          <img
            className="app-tile-icon lg"
            src="/images/arena2d-icon-v2.png"
            alt="Baron’s City"
            width={512}
            height={512}
          />
          <div className="meta-stack">
            <span className="kicker">
              <span className="dot" />
              {t.kicker}
            </span>
            <h1>Baron’s City</h1>
          </div>
        </div>
        <p className="meta">{t.intro}</p>
        <div className="actions-row" aria-label={t.langAria}>
          <Link className={locale === "tr" ? "btn primary" : "btn"} href="/tr/games/barons-city/beta/">
            Türkçe
          </Link>
          <Link className={locale === "en" ? "btn primary" : "btn"} href="/en/games/barons-city/beta/">
            English
          </Link>
        </div>
      </header>

      <div className="beta-kartlar">
        {platform !== "android" && (
          <section className="tester" aria-labelledby="beta-ios">
            <span className="kicker" lang="en">
              <span className="dot" />
              {t.ios.eyebrow}
            </span>
            <h2 id="beta-ios">{t.ios.title}</h2>
            <ol className="tester-steps">
              <Adim head={t.ios.step1Head} body={t.ios.step1Body}>
                <Dugme href={TESTFLIGHT_UYGULAMASI} label={t.ios.step1Cta} soon={t.soon} />
              </Adim>
              <Adim head={t.ios.step2Head} body={t.ios.step2Body}>
                <Dugme href={TESTFLIGHT_DAVET} label={t.ios.step2Cta} soon={t.soon} primary />
              </Adim>
            </ol>
          </section>
        )}

        {platform !== "ios" && (
          <section className="tester" aria-labelledby="beta-android">
            <span className="kicker" lang="en">
              <span className="dot" />
              {t.android.eyebrow}
            </span>
            <h2 id="beta-android">{t.android.title}</h2>
            <p className="tester-intro">{t.android.intro}</p>
            <ol className="tester-steps">
              <Adim head={t.android.step1Head} body={t.android.step1Body}>
                <Dugme href={grupVar ? grupKatilma(locale) : ""} label={t.android.step1Cta} soon={t.soon} primary />
              </Adim>
              <Adim head={t.android.step2Head} body={t.android.step2Body}>
                <Dugme
                  href={grupVar ? `https://play.google.com/apps/testing/${ANDROID_PAKETI}?hl=${locale}` : ""}
                  label={t.android.step2Cta}
                  soon={t.soon}
                />
              </Adim>
              <Adim head={t.android.step3Head} body={t.android.step3Body}>
                <Dugme
                  href={grupVar ? `https://play.google.com/store/apps/details?id=${ANDROID_PAKETI}&hl=${locale}` : ""}
                  label={t.android.step3Cta}
                  soon={t.soon}
                />
              </Adim>
            </ol>
          </section>
        )}
      </div>

      <p className="tester-hint">
        {t.help} <a href={`mailto:${links.email}`}>{links.email}</a> ·{" "}
        <Link href={`/${locale}/games/arena2d/privacy/`}>{t.privacy}</Link>
      </p>
    </main>
  );
}
