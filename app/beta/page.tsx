import type { Metadata } from "next";
import { betaMetadata } from "../barons-city-beta/meta";
import { TESTFLIGHT_DAVET } from "../barons-city-beta/ayarlar";

export const metadata: Metadata = betaMetadata("tr");

/**
 * Atlama kaydı (sekme başına). TestFlight'tan bu sayfaya geri düşen kişi ikinci kez atlatılmaz, adımlar sayfasını
 * görür (TestFlight'ta takılan oradan devam eder). Yeni sekme ya da yeni açılış yine atlar.
 */
const ATLAMA_ANAHTARI = "barons-city-beta-atlama";

/**
 * Sayfa göstermeden yönlendirir:
 *  - iPhone / iPad → TestFlight davetine doğrudan. iPadOS 13+ tarayıcıda "Macintosh" görünür; dokunma noktası sayısı
 *    (iPad 5, Mac 0–1) onu gerçek Mac'ten ayırır (app/platform.ts ile aynı ölçüt).
 *  - Android ve bilgisayar → adımlar sayfası (Android'de yalnız Android adımları, bilgisayarda ikisi). Telefonun dili
 *    Türkçe değilse İngilizce sayfa. Android'i Play'e atlatmıyoruz: önce Google Grubuna katılmak gerekiyor.
 * Davet adresi boşsa (ayarlar.ts) atlama kapalıdır. Depolama kapalıysa (gizli sekme) atlama yine yapılır; kayıt yalnız
 * ikinci atlamayı önler. JavaScript yoksa aşağıdaki iki düğme.
 */
const yonlendir = `(function(){
var k=${JSON.stringify(ATLAMA_ANAHTARI)},t=${JSON.stringify(TESTFLIGHT_DAVET)},u=navigator.userAgent,done=false;
var ios=/iPhone|iPad|iPod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
try{done=sessionStorage.getItem(k)==="1"}catch(e){}
if(t&&ios&&!done){try{sessionStorage.setItem(k,"1")}catch(e){}location.replace(t);return}
location.replace(/^tr/i.test(navigator.language||"tr")?"/tr/games/barons-city/beta/":"/en/games/barons-city/beta/");
})();`;

/** mgumrah.com/beta — arkadaşlara verilen kısa adres: iPhone'da doğrudan TestFlight, öteki cihazda adımlar sayfası. */
export default function BetaShortLinkPage() {
  return (
    <main className="doc container">
      <script dangerouslySetInnerHTML={{ __html: yonlendir }} />
      <header className="doc-hdr">
        <h1>Baron’s City</h1>
        <div className="actions-row">
          <a className="btn primary" href="/tr/games/barons-city/beta/">
            Türkçe
          </a>
          <a className="btn" href="/en/games/barons-city/beta/">
            English
          </a>
        </div>
      </header>
    </main>
  );
}
