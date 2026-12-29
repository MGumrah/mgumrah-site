import type { Metadata } from "next";
import { SITE_URL } from "../site-metadata";
import ham from "./veri.json";
import "./claude-skor.css";

/**
 * Claude modellerinin kodlama puanları, efor seviyesine göre. Bütün sayılar ve
 * özet metni `veri.json`'da: yeni puan gelince YALNIZ o dosya değişir. Bir
 * efor/model yayımlanmamışsa dosyaya yazılmaz, tabloda "–" görünür.
 * Aramaya kapalı; menüde ve site haritasında yok.
 */
type Olcum = {
  puan: number;
  /** Görev başına ABD doları. */
  maliyet?: number;
  /** Görev başına dakika. */
  dakika?: number;
  not?: string;
  [altTest: string]: number | string | undefined;
};
type Test = {
  ad: string;
  olcen: string;
  bagimsiz: boolean;
  birim: string;
  ondalik: number;
  aciklama: string;
  ekNot?: string;
  kaynak: string;
  altTestler?: { alan: string; ad: string }[];
  modeller: Record<string, Partial<Record<string, Olcum>>>;
};
type Veri = {
  sonGuncelleme: string;
  ozet: { baslik: string; metin: string }[];
  ozetKaynagi: string;
  eforlar: string[];
  testler: Test[];
};

const veri = ham as unknown as Veri;

const baslik = "Claude kodlama puanları";
const aciklama = "Claude modellerinin kodlama testlerindeki puanları ve maliyetleri, efor seviyesine göre.";

export const metadata: Metadata = {
  title: baslik,
  description: aciklama,
  robots: { index: false, follow: false },
  alternates: { canonical: "/claude-skor/" },
  openGraph: { title: baslik, description: aciklama, url: `${SITE_URL}/claude-skor/`, locale: "tr_TR", type: "website" }
};

const sayi = (n: number, ondalik: number) =>
  n.toLocaleString("tr-TR", { minimumFractionDigits: ondalik, maximumFractionDigits: ondalik });
const para = (n: number) => `${sayi(n, 2)} $`;
const sure = (dk: number) => (dk >= 60 ? `${sayi(dk / 60, 1)} sa` : `${sayi(dk, 1)} dk`);
const puan = (n: number, test: Test) => (test.birim === "%" ? `%${sayi(n, test.ondalik)}` : sayi(n, test.ondalik));
const tarih = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function PuanTablosu({ test }: { test: Test }) {
  const modeller = Object.entries(test.modeller);
  const olcumler = modeller.flatMap(([, m]) => Object.values(m).map((o) => o!));
  const enIyi = Math.max(...olcumler.map((o) => o.puan));
  /** Bir dolara düşen puan: maliyeti yayımlanmış her hücrede hesaplanır. */
  const verim = (o: Olcum) => (o.maliyet ? o.puan / o.maliyet : undefined);
  const enVerimli = Math.max(...olcumler.map((o) => verim(o) ?? 0));
  return (
    <div className="skor-kaydir" tabIndex={0} role="region" aria-label={`${test.ad} puan tablosu`}>
      <table className="skor-tablo">
        <thead>
          <tr>
            <th scope="col">Efor</th>
            {modeller.map(([ad]) => (
              <th scope="col" key={ad}>{ad}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {veri.eforlar.map((efor) => (
            <tr key={efor}>
              <th scope="row">{efor}</th>
              {modeller.map(([ad, m]) => {
                const o = m[efor];
                if (!o) return <td key={ad} className="skor-yok">–</td>;
                const alt = [
                  o.maliyet !== undefined && para(o.maliyet),
                  o.dakika !== undefined && sure(o.dakika),
                  o.not
                ].filter(Boolean);
                return (
                  <td key={ad} className={o.puan === enIyi ? "skor-iyi" : undefined}>
                    <strong>{puan(o.puan, test)}</strong>
                    {alt.length > 0 && <small>{alt.join(" · ")}</small>}
                    {verim(o) !== undefined && (
                      <small className={verim(o) === enVerimli ? "skor-verim skor-verim-iyi" : "skor-verim"}>
                        1 $ başına {sayi(verim(o)!, 1)} {test.birim === "%" ? "puan" : test.birim}
                        {verim(o) === enVerimli && " · en verimli"}
                      </small>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ortalama bir puanın arkasındaki alt testler: satır başına bir model + efor. */
function AyrintiTablosu({ test }: { test: Test }) {
  const altlar = test.altTestler ?? [];
  const satirlar = Object.entries(test.modeller).flatMap(([model, m]) =>
    veri.eforlar.flatMap((efor) => (m[efor] ? [{ model, efor, o: m[efor] }] : []))
  );
  const enler = altlar.map(({ alan }) => Math.max(...satirlar.map(({ o }) => Number(o[alan]))));
  return (
    <details className="skor-ayrinti">
      <summary>Alt testlerin puanları</summary>
      <div className="skor-kaydir" tabIndex={0} role="region" aria-label={`${test.ad} alt test tablosu`}>
        <table className="skor-tablo skor-dar">
          <thead>
            <tr>
              <th scope="col">Model</th>
              {altlar.map(({ alan, ad }) => (
                <th scope="col" key={alan}>{ad}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {satirlar.map(({ model, efor, o }) => (
              <tr key={model + efor}>
                <th scope="row">{model} <span>{efor}</span></th>
                {altlar.map(({ alan }, i) => (
                  <td key={alan} className={Number(o[alan]) === enler[i] ? "skor-iyi" : undefined}>
                    {puan(Number(o[alan]), test)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function ClaudeSkorSayfasi() {
  return (
    <main className="container skor">
      <header className="skor-bas">
        <h1>{baslik}</h1>
        <p>
          Son güncelleme: <time dateTime={veri.sonGuncelleme}>{tarih(veri.sonGuncelleme)}</time>
        </p>
      </header>

      <section aria-labelledby="skor-ozet">
        <h2 id="skor-ozet">Hangi eforu seçmeli?</h2>
        <ul className="skor-ozet">
          {veri.ozet.map((o) => (
            <li key={o.baslik}>
              <h3>{o.baslik}</h3>
              <p>{o.metin}</p>
            </li>
          ))}
        </ul>
        <p className="skor-not">{veri.ozetKaynagi}</p>
      </section>

      <p className="skor-uyari">
        Her tablo kendi içinde okunur: farklı testlerin puanları birbiriyle kıyaslanmaz. 1-2 puanlık farklar anlamlı
        sayılmaz. Renkli kutu o tablonun en yüksek puanıdır, “–” yayımlanmamış demektir. “1 $ başına” satırı puanın
        görev maliyetine bölümüdür; maliyeti yayımlanmayan testlerde yoktur.
      </p>

      {veri.testler.map((test) => (
        <section key={test.ad + test.olcen} className="skor-test">
          <h2>{test.ad}</h2>
          <p className="skor-olcen">
            {test.olcen}: {test.bagimsiz ? "bağımsız ölçüm kuruluşu" : "kendi yapay zekâ kodlama ürününü satan şirket"}
          </p>
          <p>{test.aciklama}</p>
          <PuanTablosu test={test} />
          {test.altTestler && <AyrintiTablosu test={test} />}
          {test.ekNot && <p className="skor-not">{test.ekNot}</p>}
          <p className="skor-not">
            Kaynak: <a href={test.kaynak} target="_blank" rel="noreferrer">{new URL(test.kaynak).hostname.replace(/^www\./, "")}</a>
          </p>
        </section>
      ))}
    </main>
  );
}
