"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./icons";
import { halkaLinks, links } from "./site-config";
import type { Locale } from "./locale";

/**
 * Ana sayfa vitrini: projeler büyük görsellerle yan yana kayar.
 *
 * Kaydırma tarayıcının kendi scroll-snap'idir (dokunmatik, tekerlek ve klavye
 * özgün çalışır); oklar ve noktalar yalnız aynı kaydırmayı tetikler. Otomatik
 * oynatma 7 sn'de bir ilerler; imleç/odak vitrinin üstündeyken, sekme gizliyken,
 * vitrin ekranda değilken ve kullanıcı bir kez dokunduktan sonra durur.
 * `prefers-reduced-motion` açıksa hiç başlamaz ve geçişler anlıktır.
 *
 * Görseller gerçektir: Tekno Satış demo verili, Tekno Portal kişisel verisi
 * bulanıklaştırılmış ekran turu görüntüleri (public/images/screens), canlı
 * sitelerin (sevcanhome.com, balim.cafe, gumrah.app) tarayıcı görüntüleri,
 * Tomar'ın mağaza betiğiyle üretilen örnek-belgeli pencere görüntüsü, Halka Rush'ın
 * App Store ekran görüntüleri, Baron’s City ve ARENA 3D oyun içi görüntüleri.
 */

type L = { tr: string; en: string };
const l = (tr: string, en: string): L => ({ tr, en });

type Chip = { label: L; live?: boolean };

type Visual =
  | { kind: "phones"; shots: string[]; height?: number }
  | { kind: "site"; src: string; host: string }
  | { kind: "icon"; src: string }
  | { kind: "shots"; srcs: string[] };

type Cta = { label: L; href: string; external?: boolean; primary?: boolean };

type Slide = {
  id: string;
  accent: string;
  eyebrow: L;
  name: string;
  body: L;
  chips: Chip[];
  ctas: Cta[];
  visual: Visual;
};

const scr = (app: string, name: string) => `/images/screens/v2/${app}/${name}.webp`;
/** Tekno Satış: demo sunucusunun uydurma verili görüntüleri (/tr/tanitim ile ortak). */
const demo = (name: string) => `/images/tanitim/v1/${name}.webp`;

const SLIDES: Slide[] = [
  {
    id: "teknosales",
    accent: "#2b87b8",
    eyebrow: l("Satış ve cari takibi · Android, iOS, Windows", "Sales and accounts · Android, iOS, Windows"),
    name: "Tekno Satış",
    body: l(
      "B2B satış ekipleri için müşteri hesapları, fatura takibi, tahsilat raporları ve ürün kataloglarını tek yerde toplar.",
      "Brings customer accounts, invoice tracking, collection reports and product catalogs together for B2B sales teams."
    ),
    chips: [
      { label: l("Android · Yayında", "Android · Live"), live: true },
      { label: l("iOS · Yayında", "iOS · Live"), live: true },
      { label: l("Windows · Yayında", "Windows · Live"), live: true }
    ],
    ctas: [{ label: l("Uygulamayı incele", "View the app"), href: "/apps/teknosales/", primary: true }],
    visual: { kind: "phones", height: 1140, shots: [demo("teklif-hazirla"), demo("ana-sayfa"), demo("kar-zarar")] }
  },
  {
    id: "teknoportal",
    accent: "#2f9e6e",
    eyebrow: l("Müşteri portalı · iOS, Android, Windows", "Customer portal · iOS, Android, Windows"),
    name: "Tekno Portal",
    body: l(
      "Müşterilerin kendi ekstresini, bakiyesini ve faturalarını görüp kartla ödeme yaptığı, kendi kataloğundan sipariş verdiği uygulama.",
      "Customers review their own statement, balance and invoices, pay by card and order from their own catalog."
    ),
    chips: [
      { label: l("iOS · Yayında", "iOS · Live"), live: true },
      { label: l("Windows · Yayında", "Windows · Live"), live: true },
      { label: l("Android · Yayında", "Android · Live"), live: true }
    ],
    ctas: [{ label: l("Uygulamayı incele", "View the app"), href: "/apps/teknoportal/", primary: true }],
    visual: { kind: "phones", shots: [scr("teknoportal", "home2"), scr("teknoportal", "home"), scr("teknoportal", "katalog")] }
  },
  {
    id: "gumrahsaha",
    accent: "#7c72d8",
    eyebrow: l("Saha satış · Web, Android, iOS, Windows", "Field sales · Web, Android, iOS, Windows"),
    name: "Gümrah Saha",
    body: l(
      "Satış ekipleri ve yöneticiler için cari, stok, teklif, sipariş, fatura ve tahsilat takibi. Her firma kendi sunucu kurulumuna kendi firma koduyla bağlanır.",
      "Account, stock, quote, order, invoice and collection tracking for sales teams and managers. Each firm connects to its own server installation with its own firm code."
    ),
    chips: [
      { label: l("Web · Yayında", "Web · Live"), live: true },
      { label: l("Android · Yakında", "Android · Soon") },
      { label: l("iOS · Yakında", "iOS · Soon") }
    ],
    ctas: [
      { label: l("Uygulamayı incele", "View the app"), href: "/apps/gumrahsaha/", primary: true },
      { label: l("Siteyi aç", "Visit site"), href: links.gumrahApp, external: true }
    ],
    visual: { kind: "site", src: "/images/showcase/gumrahapp.webp", host: "gumrah.app" }
  },
  {
    id: "tomar",
    accent: "#d98b3a",
    eyebrow: l("Windows masaüstü · PDF düzenleyici", "Windows desktop · PDF editor"),
    name: "Tomar PDF",
    body: l(
      "Sık kullanılan PDF işlerini tek pencerede toplayan hafif bir düzenleyici: arama, kalem ve vurgu, sayfa düzenleme, birleştirme ve bölme. Veriler cihazda kalır.",
      "A lightweight editor that brings everyday PDF tasks into one window: search, pen and highlight, page editing, merge and split. Your data stays on your device."
    ),
    chips: [{ label: l("Windows · Yayında", "Windows · Live"), live: true }],
    ctas: [{ label: l("Uygulamayı incele", "View the app"), href: "/apps/tomar/", primary: true }],
    visual: { kind: "site", src: "/images/showcase/tomar-pencere.webp", host: "Tomar PDF" }
  },
  {
    id: "halka",
    accent: "#d6a23a",
    eyebrow: l("Oyun · iPhone ve iPad", "Game · iPhone and iPad"),
    name: "Halka Rush",
    body: l(
      "Tek parmakla oynanan hızlı bir refleks oyunu: iç ve dış halka arasında geç, kırmızı yaylardan kaç, altınları topla. Çevrimdışı oynanır, hesap gerekmez.",
      "A fast one-finger reflex game: switch between the inner and outer ring, dodge the red arcs, collect gold. Plays offline, no account needed."
    ),
    chips: [{ label: l("iOS · Yayında", "iOS · Live"), live: true }],
    ctas: [
      { label: l("App Store", "App Store"), href: halkaLinks.appStore, external: true, primary: true },
      { label: l("Tüm oyunlar", "All games"), href: "/games/" }
    ],
    visual: {
      kind: "phones",
      height: 1173,
      shots: ["/images/showcase/halka-1.webp", "/images/showcase/halka-2.webp", "/images/showcase/halka-3.webp"]
    }
  },
  {
    id: "arena2d",
    accent: "#3a7bd8",
    eyebrow: l("Oyun · Tepeden nişancı · iPhone", "Game · Top-down shooter · iPhone"),
    name: "Baron’s City",
    body: l(
      "İki başparmakla oynanan hızlı bir tepeden bakışlı nişancı: odaları temizle, anahtarı al, kapıdan geç; her beşinci odada seni bir boss bekliyor. Çevrimdışı oynanır, hesap gerekmez.",
      "A fast twin-stick top-down shooter: clear every room, grab the key and walk through the door, with a boss waiting every fifth room. Plays offline, no account needed."
    ),
    chips: [{ label: l("iOS · Yakında", "iOS · Soon") }],
    ctas: [{ label: l("Oyunlar", "Games"), href: "/games/", primary: true }],
    visual: {
      kind: "phones",
      height: 1170,
      shots: ["/images/showcase/arena2d-savas.webp", "/images/showcase/arena2d-menu.webp", "/images/showcase/arena2d-boss.webp"]
    }
  },
  {
    id: "arena3d",
    accent: "#d8573b",
    eyebrow: l("Oyun · 3B aksiyon", "Game · 3D action"),
    name: "ARENA 3D",
    body: l(
      "ARENA'nın omuz arkası kameralı 3B sürümü: odaları temizle, anahtarı al, kapıdan geç; her beşinci odada bir boss var. Açık dünyada gezip kamp ve bina temizle. Geliştirme sürüyor.",
      "The over-the-shoulder 3D take on ARENA: clear the rooms, grab the key, walk through the door; a boss waits every fifth room. Roam an open world and clear camps and buildings. In development."
    ),
    chips: [{ label: l("Geliştirme aşamasında", "In development") }],
    ctas: [{ label: l("Oyunlar", "Games"), href: "/games/", primary: true }],
    visual: { kind: "shots", srcs: ["/images/games/arena3d-1-v2.webp", "/images/games/arena3d-2-v2.webp"] }
  },
  {
    id: "sevcanhome",
    accent: "#c79b6d",
    eyebrow: l("E-ticaret · Ev tekstili", "E-commerce · Home textiles"),
    name: "Sevcan Home",
    body: l(
      "Nevresim, çarşaf takımı ve banyo/mutfak ürünleri için Next.js ile geliştirdiğim e-ticaret sitesi: ürün katalogları, sepet ve ödeme akışı.",
      "An e-commerce site built with Next.js for bedding, sheet sets and bath/kitchen products: catalogs, cart and checkout."
    ),
    chips: [{ label: l("Web · Yayında", "Web · Live"), live: true }],
    ctas: [
      { label: l("Detaylar", "Details"), href: "/sites/sevcanhome/", primary: true },
      { label: l("Siteyi aç", "Visit site"), href: "https://sevcanhome.com", external: true }
    ],
    visual: { kind: "site", src: "/images/showcase/sevcanhome-v2.webp", host: "sevcanhome.com" }
  },
  {
    id: "balim",
    accent: "#e0a526",
    eyebrow: l("Kafe sitesi · QR menü · Denizli", "Café site · QR menu · Denizli"),
    name: "Balım Kafe",
    body: l(
      "Denizli'deki Balım Kafe için tanıtım sitesi ve QR menü. Adres, harita ve çalışma saatleri tek sayfada; menü kod değiştirmeden güncellenir.",
      "The website and QR menu for Balım Kafe in Denizli. Address, map and opening hours on one page; the menu updates without touching code."
    ),
    chips: [{ label: l("Web · Yayında", "Web · Live"), live: true }],
    ctas: [
      { label: l("Detaylar", "Details"), href: "/sites/balim/", primary: true },
      { label: l("Siteyi aç", "Visit site"), href: "https://balim.cafe", external: true }
    ],
    visual: { kind: "site", src: "/images/showcase/balim-v2.webp", host: "balim.cafe" }
  }
];

const copy = {
  tr: {
    label: "Proje vitrini",
    prev: "Önceki proje",
    next: "Sonraki proje",
    pause: "Otomatik kaymayı durdur",
    play: "Otomatik kaymayı başlat",
    goTo: (n: number, name: string) => `${n}. proje: ${name}`,
    slide: (n: number, total: number, name: string) => `${n} / ${total}: ${name}`
  },
  en: {
    label: "Project showcase",
    prev: "Previous project",
    next: "Next project",
    pause: "Pause auto-advance",
    play: "Start auto-advance",
    goTo: (n: number, name: string) => `Project ${n}: ${name}`,
    slide: (n: number, total: number, name: string) => `${n} of ${total}: ${name}`
  }
};

const INTERVAL_MS = 7000;

function Visual({ v, first }: { v: Visual; first: boolean }) {
  const lazy = first ? undefined : ("lazy" as const);
  if (v.kind === "phones") {
    return (
      <div className="sx-visual sx-phones" aria-hidden="true">
        {v.shots.map((src, i) => (
          <img
            key={src}
            className={`sx-phone p${i + 1}`}
            src={src}
            alt=""
            width={540}
            height={v.height ?? 1099}
            loading={lazy}
            decoding="async"
          />
        ))}
      </div>
    );
  }
  if (v.kind === "site") {
    return (
      <div className="sx-visual sx-site" aria-hidden="true">
        <div className="sx-browser">
          <div className="sx-browser-bar">
            <i /> <i /> <i />
            <span lang="en">{v.host}</span>
          </div>
          <img src={v.src} alt="" width={1040} height={650} loading={lazy} decoding="async" />
        </div>
      </div>
    );
  }
  if (v.kind === "icon") {
    return (
      <div className="sx-visual sx-icon" aria-hidden="true">
        <img src={v.src} alt="" width={512} height={512} loading={lazy} decoding="async" />
      </div>
    );
  }
  return (
    <div className="sx-visual sx-shots" aria-hidden="true">
      {v.srcs.map((src, i) => (
        <img key={src} className={`sx-shot s${i + 1}`} src={src} alt="" width={1280} height={720} loading={lazy} decoding="async" />
      ))}
    </div>
  );
}

export default function HomeShowcase({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const total = SLIDES.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reducedRef = useRef(false);
  // Hover/focus/hidden-tab/off-screen pauses are temporary and live in a ref so
  // they never re-render; `playing` is the user-visible on/off switch.
  const holdRef = useRef({ hover: false, focus: false, hidden: false, offscreen: false });
  const indexRef = useRef(0);
  indexRef.current = index;

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = ((i % total) + total) % total;
    el.scrollTo({ left: next * el.clientWidth, behavior: reducedRef.current ? "auto" : "smooth" });
  }, [total]);

  // Start autoplay only when motion is welcome.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mq.matches;
    setPlaying(!mq.matches);
    const onChange = () => {
      reducedRef.current = mq.matches;
      if (mq.matches) setPlaying(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Track the visible slide from the scroll position (works for swipe, keys, buttons).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(el.scrollLeft / Math.max(el.clientWidth, 1));
        setIndex(Math.min(total - 1, Math.max(0, i)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [total]);

  // Pause while the tab is hidden or the showcase is off screen.
  useEffect(() => {
    const hold = holdRef.current;
    const onVis = () => {
      hold.hidden = document.hidden;
    };
    onVis();
    document.addEventListener("visibilitychange", onVis);
    const root = rootRef.current;
    let io: IntersectionObserver | undefined;
    if (root && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        hold.offscreen = !e.isIntersecting;
      }, { threshold: 0.35 });
      io.observe(root);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const h = holdRef.current;
      if (h.hover || h.focus || h.hidden || h.offscreen) return;
      goTo(indexRef.current + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, goTo]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
  };

  // Any deliberate gesture hands control to the visitor for good.
  const stopAuto = () => setPlaying(false);

  return (
    <section
      ref={rootRef}
      className="sx"
      aria-roledescription="carousel"
      aria-label={t.label}
      onMouseEnter={() => (holdRef.current.hover = true)}
      onMouseLeave={() => (holdRef.current.hover = false)}
      onFocus={() => (holdRef.current.focus = true)}
      onBlur={() => (holdRef.current.focus = false)}
    >
      <div
        ref={trackRef}
        className="sx-track"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={stopAuto}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && stopAuto()}
        aria-live={playing ? "off" : "polite"}
      >
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.id}
              className="sx-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={t.slide(i + 1, total, s.name)}
              // Off-screen slides keep their links out of the tab order.
              inert={!active}
              style={{ ["--sx-a" as string]: s.accent }}
            >
              <div className="sx-copy">
                <p className="sx-eyebrow">{s.eyebrow[locale]}</p>
                <h3 className="sx-name">{s.name}</h3>
                <p className="sx-body">{s.body[locale]}</p>
                <ul className="sx-chips">
                  {s.chips.map((c) => (
                    <li key={c.label.en} className={`sx-chip${c.live ? " live" : ""}`}>
                      {c.label[locale]}
                    </li>
                  ))}
                </ul>
                <div className="sx-actions">
                  {s.ctas.map((c) =>
                    c.external ? (
                      <a
                        key={c.href}
                        className={`sx-btn${c.primary ? " primary" : ""}`}
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {c.label[locale]} <ArrowIcon />
                      </a>
                    ) : (
                      <Link key={c.href} className={`sx-btn${c.primary ? " primary" : ""}`} href={`/${locale}${c.href}`}>
                        {c.label[locale]} <ArrowIcon />
                      </Link>
                    )
                  )}
                </div>
              </div>
              <Visual v={s.visual} first={i === 0} />
            </div>
          );
        })}
      </div>

      <div className="sx-bar">
        <div className="sx-dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="sx-dot"
              aria-label={t.goTo(i + 1, s.name)}
              aria-current={i === index ? "true" : undefined}
              onClick={() => {
                stopAuto();
                goTo(i);
              }}
            />
          ))}
        </div>
        <div className="sx-ctrl">
          <span className="sx-count" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="sx-icon-btn"
            aria-label={playing ? t.pause : t.play}
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="sx-icon-btn"
            aria-label={t.prev}
            onClick={() => {
              stopAuto();
              goTo(index - 1);
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="sx-icon-btn"
            aria-label={t.next}
            onClick={() => {
              stopAuto();
              goTo(index + 1);
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
