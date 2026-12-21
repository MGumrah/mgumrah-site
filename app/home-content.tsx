import Link from "next/link";
import { ArrowIcon, GithubIcon, YoutubeIcon } from "./icons";
import HomeShowcase from "./home-showcase";
import { links } from "./site-config";
import type { Locale } from "./locale";

const copy = {
  tr: {
    introLabel: "Tanıtım",
    kicker: "Yazılım geliştirici · Denizli, Türkiye",
    title: "İşletmeler için mobil, masaüstü ve web yazılımı.",
    lede: "Satış, cari takip ve saha operasyonları için uygulamalar tasarlıyor ve geliştiriyorum. Android, iOS, Windows ve web'de canlı ürünler.",
    ctaProjects: "Projeleri incele",
    ctaContact: "İletişime geç",

    projectsEyebrow: "Projeler",
    projectsTitle: "Geliştirdiğim ürünler",
    projectsAll: "Tüm projeler",

    servicesEyebrow: "Neler yapıyorum",
    servicesTitle: "Fikirden mağazaya, tek elden",
    services: [
      {
        title: "Mobil uygulamalar",
        text: "Android ve iOS için saha ve satış ekiplerinin günlük işini hızlandıran, çevrimdışı da çalışabilen uygulamalar.",
        tags: "Kotlin · Swift"
      },
      {
        title: "Masaüstü yazılım",
        text: "Windows için kurumsal masaüstü uygulamaları ve araçlar: mağaza yayını, güncelleme ve kurulum dahil.",
        tags: ".NET · WinUI"
      },
      {
        title: "Web ve bulut",
        text: "ERP ve muhasebe verisini ekiplerin eline taşıyan API'ler ve web arayüzleri; hızlı, güvenli ve bakımı kolay.",
        tags: "Next.js · API · Cloudflare"
      }
    ],

    browseEyebrow: "Keşfet",
    browse: [
      { title: "Uygulamalar", text: "Tekno Satış, Tekno Portal, Gümrah Saha ve Tomar PDF.", href: "/apps/" },
      { title: "Oyunlar", text: "Halka Rush, Baron’s City ve ARENA 3D.", href: "/games/" },
      { title: "Web Siteleri", text: "Sevcan Home, Balım Kafe, gumrah.app ve mgumrah.com.", href: "/sites/" }
    ],

    contactId: "iletisim",
    contactEyebrow: "İletişim",
    contactTitle: "Bir proje mi konuşalım?",
    contactText: "Proje, iş birliği veya destek için yazın. İş günlerinde genellikle aynı gün içinde dönüş yaparım.",
    contactEmail: "E-posta",
    contactLocation: "Konum",
    contactLocationValue: "Denizli, Türkiye",
    contactEntity: "İşletme",
    contactEntityValue: "Mehmet Gümrah · Şahıs işletmesi"
  },
  en: {
    introLabel: "Introduction",
    kicker: "Software developer · Denizli, Türkiye",
    title: "Mobile, desktop and web software for businesses.",
    lede: "I design and build apps for sales, account tracking and field operations. Live products on Android, iOS, Windows and the web.",
    ctaProjects: "See the projects",
    ctaContact: "Get in touch",

    projectsEyebrow: "Projects",
    projectsTitle: "Products I've built",
    projectsAll: "All projects",

    servicesEyebrow: "What I do",
    servicesTitle: "From idea to store, end to end",
    services: [
      {
        title: "Mobile apps",
        text: "Android and iOS apps that speed up the daily work of field and sales teams, and keep working offline.",
        tags: "Kotlin · Swift"
      },
      {
        title: "Desktop software",
        text: "Business desktop apps and tools for Windows, including store publishing, updates and installation.",
        tags: ".NET · WinUI"
      },
      {
        title: "Web and cloud",
        text: "APIs and web interfaces that put ERP and accounting data in your team's hands; fast, secure and easy to maintain.",
        tags: "Next.js · API · Cloudflare"
      }
    ],

    browseEyebrow: "Explore",
    browse: [
      { title: "Apps", text: "Tekno Sales, Tekno Portal, Gümrah Saha and Tomar PDF.", href: "/apps/" },
      { title: "Games", text: "Halka Rush, Baron’s City and ARENA 3D.", href: "/games/" },
      { title: "Websites", text: "Sevcan Home, Balım Kafe, gumrah.app and mgumrah.com.", href: "/sites/" }
    ],

    contactId: "contact",
    contactEyebrow: "Contact",
    contactTitle: "Have a project in mind?",
    contactText: "Write to me about a project, a collaboration or support. I usually reply within the same business day.",
    contactEmail: "Email",
    contactLocation: "Location",
    contactLocationValue: "Denizli, Türkiye",
    contactEntity: "Business",
    contactEntityValue: "Mehmet Gümrah · Sole proprietorship"
  }
};

export default function HomeContent({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <main>
      <section className="home-hero container" aria-label={t.introLabel}>
        <p className="kicker">
          <span className="dot" />
          {t.kicker}
        </p>
        <h1 className="home-title">{t.title}</h1>
        <p className="lede">{t.lede}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#projeler">
            {t.ctaProjects}
            <ArrowIcon />
          </a>
          <a className="btn" href={`#${t.contactId}`}>
            {t.ctaContact}
          </a>
        </div>
      </section>

      <section id="projeler" className="home-sec container" aria-labelledby="home-projects-h">
        <div className="home-sec-head">
          <div>
            <p className="home-eyebrow">{t.projectsEyebrow}</p>
            <h2 id="home-projects-h">{t.projectsTitle}</h2>
          </div>
        </div>
        <HomeShowcase locale={locale} />
      </section>

      <section className="home-sec container" aria-labelledby="home-services-h">
        <div className="home-sec-head">
          <div>
            <p className="home-eyebrow">{t.servicesEyebrow}</p>
            <h2 id="home-services-h">{t.servicesTitle}</h2>
          </div>
        </div>
        <div className="svc-grid">
          {t.services.map((s) => (
            <article className="svc-card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="svc-tags">{s.tags}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="home-sec tight container" aria-label={t.browseEyebrow}>
        <div className="browse-grid">
          {t.browse.map((b) => (
            <Link className="browse-card" key={b.href} href={`/${locale}${b.href}`}>
              <span className="browse-title">
                {b.title}
                <ArrowIcon />
              </span>
              <span className="browse-text">{b.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id={t.contactId} className="home-sec container" aria-labelledby="home-contact-h">
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="home-eyebrow">{t.contactEyebrow}</p>
            <h2 id="home-contact-h">{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <a className="contact-mail" href={`mailto:${links.email}`}>
              {links.email}
              <ArrowIcon />
            </a>
          </div>
          <dl className="contact-facts">
            <div>
              <dt>{t.contactEmail}</dt>
              <dd>
                <a href={`mailto:${links.email}`}>{links.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t.contactLocation}</dt>
              <dd>{t.contactLocationValue}</dd>
            </div>
            <div>
              <dt>{t.contactEntity}</dt>
              <dd>{t.contactEntityValue}</dd>
            </div>
            <div>
              <dt>Web</dt>
              <dd className="contact-links">
                <a href={links.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href={links.youtube} target="_blank" rel="noreferrer">
                  <YoutubeIcon size={16} /> YouTube
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
