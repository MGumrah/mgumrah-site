"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./icons";
import { links } from "./site-config";
import type { Kart, KartBolumu } from "./tanitim-gorsel";
import Sunum from "./tanitim-sunum";
import ThemeToggle from "./theme-toggle";

const ON_EK = "#sunum-";

/**
 * Adres çubuğuna sunumdaki kartı yazar. Next'in yamaladığı history yerine
 * tarayıcının kendisi çağrılır: kart değiştikçe yönlendirici yeniden
 * çizilmesin. Durum nesnesi aynen taşındığı için geri düğmesi Next'te çalışır.
 */
function adres(yontem: "pushState" | "replaceState", hash: string) {
  History.prototype[yontem].call(window.history, window.history.state, "", window.location.pathname + hash);
}

function OynatIkonu() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path d="M4 2.6v10.8a.6.6 0 0 0 .92.5l8.4-5.4a.6.6 0 0 0 0-1l-8.4-5.4A.6.6 0 0 0 4 2.6Z" />
    </svg>
  );
}

export default function Tanitim({ bolumler, kapak }: { bolumler: KartBolumu[]; kapak: Kart[] }) {
  const kartlar = bolumler.flatMap((bolum) => bolum.kartlar);
  const [sunum, setSunum] = useState<number | null>(null);
  const [aktifBolum, setAktifBolum] = useState(bolumler[0]?.id);
  /** Sunum geçmişe bir adım ekleyerek açıldıysa kapatmak "geri" demektir. */
  const adimVar = useRef(false);
  /** "Geri" eşzamansızdır: ikinci dokunuş bir önceki sayfaya kadar gitmesin. */
  const kapaniyor = useRef(false);
  const gezinme = useRef<HTMLElement>(null);

  function baslat(id: string) {
    adimVar.current = true;
    adres("pushState", ON_EK + id);
    setSunum(Math.max(0, kartlar.findIndex((kart) => kart.id === id)));
  }

  function kapat() {
    if (kapaniyor.current) return;
    if (adimVar.current) {
      kapaniyor.current = true;
      window.history.back();
      return;
    }
    adres("replaceState", "");
    setSunum(null);
  }

  function kartDegisti(id: string) {
    if (!kapaniyor.current) adres("replaceState", ON_EK + id);
  }

  // Geri düğmesi sunumu kapatır. Adresinde kart yazılı açılan sayfa (yenileme,
  // telefonun arkada bıraktığı sekme, gönderilen bağlantı) o karttan başlar.
  useEffect(() => {
    const oku = () => {
      const { hash } = window.location;
      kapaniyor.current = false;
      if (!hash.startsWith(ON_EK)) {
        adimVar.current = false;
        setSunum(null);
        return;
      }
      const id = hash.slice(ON_EK.length);
      const i = kartlar.findIndex((kart) => kart.id === id);
      setSunum(id === "son" ? kartlar.length : Math.max(0, i));
    };
    oku();
    window.addEventListener("popstate", oku);
    return () => window.removeEventListener("popstate", oku);
    // Kart listesi derleme sırasında sabitlenir, sayfa açıkken değişmez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Bölüm çubuğunda bulunulan bölüm: üst kenarı ekranın üçte birini geçmiş son
  // bölüm. Sayfanın sonunda, ekran ne kadar uzun olursa olsun son bölüm.
  useEffect(() => {
    let kare = 0;
    const isaretle = () => {
      kare = 0;
      if (document.querySelector("dialog[open]")) return; // sunum açıkken gövde sabit
      const hepsi = [...document.querySelectorAll<HTMLElement>(".tn-bolum")];
      if (!hepsi.length) return;
      const { scrollHeight } = document.documentElement;
      const sonda = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
      const gecilen = sonda ? hepsi : hepsi.filter((b) => b.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setAktifBolum((gecilen.at(-1) ?? hepsi[0]).id);
    };
    const iste = () => {
      kare ||= requestAnimationFrame(isaretle);
    };
    iste();
    window.addEventListener("scroll", iste, { passive: true });
    window.addEventListener("resize", iste);
    return () => {
      cancelAnimationFrame(kare);
      window.removeEventListener("scroll", iste);
      window.removeEventListener("resize", iste);
    };
  }, []);

  useEffect(() => {
    const cubuk = gezinme.current;
    const link = cubuk?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!cubuk || !link || cubuk.scrollWidth <= cubuk.clientWidth) return;
    cubuk.scrollTo({ left: link.offsetLeft - (cubuk.clientWidth - link.clientWidth) / 2, behavior: "smooth" });
  }, [aktifBolum]);

  return (
    <>
      <main className="tn" id="ust">
        <div className="tn-ust container">
          <a className="brand" href="#ust">
            <span className="brand-mark" aria-hidden="true">
              M
            </span>
            <span className="brand-name">MGumrah</span>
          </a>
          <ThemeToggle />
        </div>

        <header className="tn-giris container">
          <div className="tn-giris-yazi">
            <h1>Satış, sevkiyat ve finans tek uygulamada</h1>
            <p>Ekibiniz müşteriye, stoğa, teklife, faturaya ve tahsilata telefondan ya da bilgisayardan ulaşır.</p>
            {kartlar.length > 0 && (
              <div className="tn-giris-eylem">
                <button type="button" className="btn primary" onClick={() => baslat(kartlar[0].id)}>
                  <OynatIkonu /> Sunumu başlat
                </button>
                <span>{kartlar.length} ekran</span>
              </div>
            )}
          </div>
          {kapak.length > 0 && (
            <div className={`tn-kapak adet-${kapak.length}`} aria-hidden="true">
              {kapak.map((kart) => (
                <img key={kart.id} src={kart.src} alt="" width={kart.en} height={kart.boy} fetchPriority="high" />
              ))}
            </div>
          )}
        </header>

        <nav className="tn-gezinme" aria-label="Bölümler" ref={gezinme}>
          <div className="container">
            {bolumler.map((bolum) => (
              <a key={bolum.id} href={`#${bolum.id}`} aria-current={bolum.id === aktifBolum}>
                {bolum.ad}
              </a>
            ))}
          </div>
        </nav>

        {bolumler.map((bolum) => (
          <section key={bolum.id} id={bolum.id} className="tn-bolum container" aria-labelledby={`${bolum.id}-baslik`}>
            <div className="tn-bolum-bas">
              <h2 id={`${bolum.id}-baslik`}>{bolum.ad}</h2>
              <button type="button" className="tn-sun" onClick={() => baslat(bolum.kartlar[0].id)} aria-label={`Buradan başlat: ${bolum.ad}`}>
                <OynatIkonu /> Buradan başlat
              </button>
            </div>
            <div className="tn-kartlar" tabIndex={-1}>
              {bolum.kartlar.map((kart) => (
                <article className="tn-kart" key={kart.id}>
                  <button type="button" onClick={() => baslat(kart.id)} aria-label={`${kart.baslik}: tam ekran göster`}>
                    <img src={kart.src} alt={`${kart.baslik} ekranı`} width={kart.en} height={kart.boy} loading="lazy" decoding="async" />
                  </button>
                  <h3>{kart.baslik}</h3>
                  <p>{kart.metin}</p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="tn-kapanis container" aria-labelledby="iletisim-baslik">
          <div className="contact-panel">
            <div className="contact-copy">
              <h2 id="iletisim-baslik">iPhone, Android ve Windows&apos;ta çalışır</h2>
              <p>Telefonda ve bilgisayarda aynı bilgileri görürsünüz. Sorularınız için bize yazın.</p>
              <a className="contact-mail" href={`mailto:${links.email}`}>
                {links.email}
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <div className="tn-imza container">© 2026 Mehmet Gümrah · Denizli</div>
      </main>

      {sunum !== null && kartlar.length > 0 && (
        <Sunum bolumler={bolumler} baslangic={sunum} onKart={kartDegisti} onKapat={kapat} />
      )}
    </>
  );
}
