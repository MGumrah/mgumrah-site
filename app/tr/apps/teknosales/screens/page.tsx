import Link from "next/link";
import { buildMetadata } from "../../../../site-metadata";
import Tanitim from "../../../../tanitim-content";
import { gorunenBolumler, kapakKartlari } from "../../../../tanitim-gorsel";
import "../../../../tanitim.css";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/apps/teknosales/screens",
  title: "Tekno Satış Ekran Turu",
  description: "Müşteri, stok, teklif, sipariş, fatura ve tahsilat: Tekno Satış ekran ekran, tam ekran sunumla."
});

/** /tr/tanitim ile aynı içerik ve görüntüler (tanitim-data.ts), sitenin menüsü içinde. */
export default function TurkishTeknoSalesScreensPage() {
  const bolumler = gorunenBolumler("tr");

  return (
    <Tanitim
      locale="tr"
      bolumler={bolumler}
      kapak={kapakKartlari(bolumler)}
      ust={
        <div className="breadcrumb container">
          <Link href="/tr/">Anasayfa</Link>
          <span>/</span>
          <Link href="/tr/apps/">Uygulamalar</Link>
          <span>/</span>
          <Link href="/tr/apps/teknosales/">Tekno Satış</Link>
          <span>/</span>
          <span>Ekran turu</span>
        </div>
      }
      alt={
        <div className="actions-row container tn-baglantilar">
          <Link className="btn" href="/tr/apps/teknosales/">Uygulama detayları</Link>
          <Link className="btn" href="/tr/apps/teknosales/privacy/">Gizlilik</Link>
          <Link className="btn" href="/tr/apps/teknosales/support/">Destek</Link>
        </div>
      }
    />
  );
}
