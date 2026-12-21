import type { Metadata } from "next";
import { betaMetadata } from "../barons-city-beta/meta";

export const metadata: Metadata = betaMetadata("tr");

// Telefonun dili Türkçe değilse İngilizce sayfa. JavaScript yoksa aşağıdaki iki düğme.
const yonlendir = `location.replace(/^tr/i.test(navigator.language||"tr")?"/tr/games/barons-city/beta/":"/en/games/barons-city/beta/");`;

/** mgumrah.com/beta — arkadaşlara verilen kısa adres. */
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
