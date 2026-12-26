"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject, type UIEvent } from "react";
import { ArrowIcon } from "./icons";
import type { Locale } from "./locale";
import { links } from "./site-config";
import type { Kart, KartBolumu } from "./tanitim-gorsel";
import { tanitimMetni } from "./tanitim-metin";

const azHareket = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function OkIkonu({ yon }: { yon: "sol" | "sag" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={yon === "sol" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

/**
 * Bir kart. Telefonda ekran görüntüsü okunacak genişlikte durur; sığmayan alt
 * kısmı, gerçek uygulamadaki gibi aşağı kaydırılarak görülür. Büyük ekranda
 * görüntünün tamamı sığar ve kaydırma kalmaz.
 */
function Slayt({ kart, alt, yakin, aktif }: { kart: Kart; alt: string; yakin: boolean; aktif: boolean }) {
  const ekran = useRef<HTMLDivElement>(null);
  const [altiVar, setAltiVar] = useState(false);

  const olc = () => {
    const e = ekran.current;
    if (e) setAltiVar(e.scrollHeight - e.scrollTop - e.clientHeight > 24);
  };

  useEffect(() => {
    const e = ekran.current;
    if (!e) return;
    const gozlemci = new ResizeObserver(olc);
    gozlemci.observe(e);
    return () => gozlemci.disconnect();
  }, []);

  // Geçilen karta dönüldüğünde ekran yine başından görünsün.
  useEffect(() => {
    if (!aktif) ekran.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [aktif]);

  return (
    <section className="tn-slayt" aria-hidden={!aktif} aria-label={kart.baslik}>
      <div className="tn-slayt-yazi">
        <h2>{kart.baslik}</h2>
        <p>{kart.metin}</p>
      </div>
      <div className={`tn-slayt-gorsel${altiVar ? " alti-var" : ""}`}>
        <div className="tn-ekran" ref={ekran} onScroll={olc}>
          <img
            src={kart.src}
            alt={alt}
            width={kart.en}
            height={kart.boy}
            loading={yakin ? "eager" : "lazy"}
            fetchPriority={aktif ? "high" : "auto"}
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Tam ekran sunum. Kartlar yan yana bir scroll-snap şerididir: parmakla
 * kaydırma tarayıcının kendi hareketi, oklar ve klavye aynı şeridi kaydırır.
 *
 * <dialog> üst katmanda açılır (odak içeride kalır, Esc kapatır). iPhone'da
 * Safari yalnız `overflow: hidden` ile arkadaki sayfayı durdurmadığı için
 * gövde açık kaldığı sürece yerine sabitlenir.
 */
export default function Sunum({
  bolumler,
  locale,
  baslangic,
  onKart,
  onKapat
}: {
  bolumler: KartBolumu[];
  locale: Locale;
  baslangic: number;
  /** Görünen kart değişti; adres çubuğundaki #sunum-… bununla güncellenir. */
  onKart: (id: string) => void;
  onKapat: () => void;
}) {
  const t = tanitimMetni[locale];
  const kartlar = bolumler.flatMap((bolum) => bolum.kartlar.map((kart) => ({ kart, bolum })));
  const son = kartlar.length; // kapanış kartının sırası
  const [sira, setSira] = useState(baslangic);
  const pencere = useRef<HTMLDialogElement>(null);
  const serit = useRef<HTMLDivElement>(null);
  /** Art arda basılan oklar kayma bitmeden de bir sonrakine geçsin diye gidilen kart. */
  const hedef = useRef(baslangic);
  const durdu = useRef<number | undefined>(undefined);

  function kaydir(ref: RefObject<HTMLDivElement | null>, i: number, yumusak: boolean) {
    const s = ref.current;
    if (s) s.scrollTo({ left: i * s.clientWidth, behavior: yumusak && !azHareket() ? "smooth" : "instant" });
  }

  function git(i: number) {
    const yeni = Math.min(son, Math.max(0, i));
    // Uzaktaki bölüme atlarken aradaki bütün kartlar ekrandan akmasın.
    const uzak = Math.abs(yeni - hedef.current) > 2;
    hedef.current = yeni;
    kaydir(serit, yeni, !uzak);
  }

  useLayoutEffect(() => {
    const d = pencere.current;
    const govde = document.body;
    const y = window.scrollY;
    const eski = govde.getAttribute("style");

    Object.assign(govde.style, { position: "fixed", top: `-${y}px`, left: "0", right: "0", width: "100%" });
    if (d && !d.open) d.showModal();
    // Odak kapat düğmesinde değil şeritte başlasın: oklar hemen çalışır, düğmede halka görünmez.
    serit.current?.focus({ preventScroll: true });
    kaydir(serit, hedef.current, false);

    const gozlemci = new ResizeObserver(() => kaydir(serit, hedef.current, false));
    if (serit.current) gozlemci.observe(serit.current);

    return () => {
      gozlemci.disconnect();
      window.clearTimeout(durdu.current);
      if (d?.open) d.close();
      if (eski === null) govde.removeAttribute("style");
      else govde.setAttribute("style", eski);
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, []);

  function kaydiriliyor(e: UIEvent<HTMLDivElement>) {
    const s = e.currentTarget;
    if (e.target !== s || !s.clientWidth) return;
    const i = Math.min(son, Math.max(0, Math.round(s.scrollLeft / s.clientWidth)));
    if (i !== sira) setSira(i);
    window.clearTimeout(durdu.current);
    durdu.current = window.setTimeout(() => {
      hedef.current = i;
      onKart(i < son ? kartlar[i].kart.id : "son");
    }, 160);
  }

  function tus(e: KeyboardEvent<HTMLElement>) {
    const adim: Record<string, () => void> = {
      ArrowRight: () => git(hedef.current + 1),
      PageDown: () => git(hedef.current + 1),
      ArrowLeft: () => git(hedef.current - 1),
      PageUp: () => git(hedef.current - 1),
      Home: () => git(0),
      End: () => git(son)
    };
    if (!adim[e.key]) return;
    e.preventDefault();
    adim[e.key]();
  }

  const bolum = kartlar[sira]?.bolum;
  let ilk = 0;

  return (
    <dialog
      ref={pencere}
      className="tn-sunum"
      aria-label={t.sunum}
      onKeyDown={tus}
      onCancel={(e) => {
        // Esc: pencereyi tarayıcı değil, geri düğmesiyle aynı yol kapatsın.
        e.preventDefault();
        onKapat();
      }}
      // Tarayıcı ikinci Esc'te pencereyi sormadan kapatabilir; sayfa kilitli kalmasın.
      onClose={() => {
        if (!pencere.current?.open) onKapat();
      }}
    >
      <button type="button" className="tn-yuvarlak tn-kapat" aria-label={t.kapat} onClick={onKapat}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <div className="tn-serit" ref={serit} tabIndex={-1} onScroll={kaydiriliyor}>
        {kartlar.map(({ kart }, i) => (
          // Sıradaki iki kartın görüntüsü önceden iner; geçince beklenmez.
          <Slayt key={kart.id} kart={kart} alt={t.alt(kart.baslik)} yakin={i >= sira - 1 && i <= sira + 2} aktif={i === sira} />
        ))}
        <section className="tn-slayt tn-slayt-son" aria-hidden={sira !== son} aria-label={t.kapanis}>
          <div className="tn-slayt-yazi">
            <h2>{t.sonBaslik}</h2>
            <p>{t.sonMetin}</p>
            <div className="tn-son-eylemler">
              <a className="btn primary" href={`mailto:${links.email}`} tabIndex={sira === son ? 0 : -1}>
                {links.email} <ArrowIcon />
              </a>
              <button type="button" className="btn" onClick={() => git(0)} tabIndex={sira === son ? 0 : -1}>
                {t.basaDon}
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="tn-alt">
        <div className="tn-ilerleme">
          {bolumler.map((b) => {
            const bas = ilk;
            ilk += b.kartlar.length;
            const dolu = Math.min(1, Math.max(0, (sira - bas + 1) / b.kartlar.length));
            return (
              <button
                key={b.id}
                type="button"
                style={{ flexGrow: b.kartlar.length }}
                aria-label={t.bolumeGit(b.ad)}
                aria-current={b.id === bolum?.id}
                onClick={() => git(bas)}
              >
                <span style={{ transform: `scaleX(${dolu})` }} />
              </button>
            );
          })}
        </div>
        <div className="tn-kumanda">
          <button type="button" className="tn-yuvarlak" aria-label={t.onceki} disabled={sira === 0} onClick={() => git(hedef.current - 1)}>
            <OkIkonu yon="sol" />
          </button>
          <p className="tn-konum" aria-live="polite">
            <strong>{bolum?.ad ?? t.iletisim}</strong>
            {sira < son && (
              <span>
                {sira + 1} / {son}
              </span>
            )}
          </p>
          <button type="button" className="tn-yuvarlak" aria-label={t.sonraki} disabled={sira === son} onClick={() => git(hedef.current + 1)}>
            <OkIkonu yon="sag" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
