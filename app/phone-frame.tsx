/**
 * Ekran görüntüsünü çizilmiş bir telefonun içine koyar: iPhone (titanyum kenar,
 * Dynamic Island) ya da Android (köşeli gövde, delik kamera). Çerçeve CSS'tir
 * (globals.css, .ph); ölçüler telefonun genişliğine orantılı olduğu için her
 * boyda aynı görünür.
 *
 * Görüntüler durum çubuğu kırpılmış olarak saklanır; `bar` o şeridi görüntünün
 * üst rengiyle geri çizer. Tam ekran oyun görüntülerinde `bar` verilmez.
 */

export type Shot = {
  src: string;
  device: "iphone" | "android";
  width: number;
  height: number;
  bar?: string;
  /** Çubuk koyuysa yazılar beyaz olur. */
  barDark?: boolean;
};

function StatusIcons() {
  return (
    <svg className="ph-icons" viewBox="0 0 62 14" aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="9" width="3" height="4" rx="0.8" />
        <rect x="4.6" y="6.6" width="3" height="6.4" rx="0.8" />
        <rect x="9.2" y="4" width="3" height="9" rx="0.8" />
        <rect x="13.8" y="1" width="3" height="12" rx="0.8" />
        <rect x="42" y="3" width="14" height="8" rx="1.6" />
        <rect x="59" y="5" width="1.6" height="4" rx="0.8" />
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M22.5 5.2a10 10 0 0 1 13 0M25 8.3a6 6 0 0 1 8 0" strokeWidth="1.8" />
        <path d="M29 11.6v.1" strokeWidth="2.6" />
        <rect x="40" y="1" width="18" height="12" rx="3.4" strokeWidth="1" opacity="0.5" />
      </g>
    </svg>
  );
}

export function PhoneFrame({ shot, className = "", lazy = true }: { shot: Shot; className?: string; lazy?: boolean }) {
  return (
    <div className={`ph ph-${shot.device} ${className}`}>
      <div className="ph-body">
        <div className="ph-screen">
          {shot.bar ? (
            <div className={shot.barDark ? "ph-bar on-dark" : "ph-bar"} style={{ background: shot.bar }}>
              <span>09:41</span>
              <StatusIcons />
            </div>
          ) : null}
          <span className="ph-cam" />
          <img
            src={shot.src}
            alt=""
            width={shot.width}
            height={shot.height}
            loading={lazy ? "lazy" : undefined}
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Yarı kapalı iPhone Duo: iç ekran 2670×1878, kamerası ekran altında (delik yok).
 * İki yarıya birer telefon görüntüsü konur; gerçek bir Duo ekran görüntüsü değildir.
 */
export function DuoFrame({ halves, className = "", lazy = true }: { halves: [Shot, Shot]; className?: string; lazy?: boolean }) {
  return (
    <div className={`duo ${className}`}>
      <div className="duo-stage">
        {halves.map((shot, i) => (
          <div key={shot.src} className={`duo-half ${i ? "is-right" : "is-left"}`}>
            <div className="duo-screen">
              <div className="duo-bar" style={{ background: shot.bar }}>
                {i ? <StatusIcons /> : <span>09:41</span>}
              </div>
              <img
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                loading={lazy ? "lazy" : undefined}
                decoding="async"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Uygulama kartındaki üçlü: ortada iPhone, arkasında iki Android. */
export function PhoneTrio({ shots, className = "" }: { shots: Shot[]; className?: string }) {
  return (
    <div className={`ph-trio ${className}`}>
      {shots.map((shot, i) => (
        <PhoneFrame key={shot.src} shot={shot} className={`t${i + 1}`} />
      ))}
    </div>
  );
}

/** [sol, orta, sağ] görüntüyü Android / iPhone / Android olarak dizer. */
export function trio(size: [number, number], items: [src: string, bar?: string, barDark?: boolean][]): Shot[] {
  return items.map(([src, bar, barDark], i) => ({
    src,
    bar,
    barDark,
    device: i === 1 ? "iphone" : "android",
    width: size[0],
    height: size[1]
  }));
}

const v2 = (app: string, name: string) => `/images/screens/v2/${app}/${name}.webp`;
const demo = (name: string) => `/images/tanitim/v1/${name}.webp`;

/** Demo sunucusunun uydurma verili görüntüleri (Tekno Satış ekran turuyla ortak). */
export const salesShots = trio([720, 1520], [
  [demo("teklif-hazirla"), "#ffffff"],
  [demo("ana-sayfa"), "#f2f4f5"],
  [demo("kar-zarar"), "#ffffff"]
]);
/** Vitrindeki katlanan ekran: solda müşteri listesi, sağda müşteri kartı. */
export const salesDuo: [Shot, Shot] = [
  { src: demo("cariler"), device: "iphone", width: 720, height: 1520, bar: "#ffffff" },
  { src: demo("cari-karti"), device: "iphone", width: 720, height: 1520, bar: "#ffffff" }
];
export const portalShots = trio([540, 1099], [
  [v2("teknoportal", "home2"), "#f2f4f5"],
  [v2("teknoportal", "home"), "#f2f4f5"],
  [v2("teknoportal", "katalog"), "#ffffff"]
]);
export const portalShotsDark = trio([540, 1099], [
  [v2("teknoportal", "home2-dark"), "#000000", true],
  [v2("teknoportal", "home-dark"), "#000000", true],
  [v2("teknoportal", "katalog-dark"), "#0c0b0e", true]
]);
const saha = (dark: "" | "-dark") => [v2("gumrahsaha", `arama${dark}`), v2("gumrahsaha", `home3${dark}`), v2("gumrahsaha", `pano3${dark}`)];
const [arama, sahaHome, pano] = saha("");
const [aramaDark, sahaHomeDark, panoDark] = saha("-dark");
export const sahaShots = trio([540, 1099], [
  [arama, "#828282"],
  [sahaHome, "#f5f5f5"],
  [pano, "#f5f5f5"]
]);
export const sahaShotsDark = trio([540, 1099], [
  [aramaDark, "#000000", true],
  [sahaHomeDark, "#000000", true],
  [panoDark, "#141316", true]
]);
