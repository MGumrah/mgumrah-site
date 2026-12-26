import Link from "next/link";
import { buildMetadata } from "../../../../site-metadata";
import Tanitim from "../../../../tanitim-content";
import { gorunenBolumler, kapakKartlari } from "../../../../tanitim-gorsel";
import "../../../../tanitim.css";

export const metadata = buildMetadata({
  locale: "en",
  path: "/apps/teknosales/screens",
  title: "Tekno Sales Screen Tour",
  description: "Customers, stock, quotes, orders, invoices and collections: Tekno Sales screen by screen, with a full-screen presentation."
});

/** /tr/tanitim ile aynı içerik ve görüntüler (tanitim-data.ts), sitenin menüsü içinde. */
export default function EnglishTeknoSalesScreensPage() {
  const bolumler = gorunenBolumler("en");

  return (
    <Tanitim
      locale="en"
      bolumler={bolumler}
      kapak={kapakKartlari(bolumler)}
      ust={
        <div className="breadcrumb container">
          <Link href="/en/">Home</Link>
          <span>/</span>
          <Link href="/en/apps/">Apps</Link>
          <span>/</span>
          <Link href="/en/apps/teknosales/">Tekno Sales</Link>
          <span>/</span>
          <span>Screen tour</span>
        </div>
      }
      alt={
        <div className="actions-row container tn-baglantilar">
          <Link className="btn" href="/en/apps/teknosales/">App details</Link>
          <Link className="btn" href="/en/apps/teknosales/privacy/">Privacy</Link>
          <Link className="btn" href="/en/apps/teknosales/support/">Support</Link>
        </div>
      }
    />
  );
}
