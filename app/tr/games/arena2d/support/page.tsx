import { Arena2dSupport } from "../../../../games-content";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/arena2d/support",
  title: "Baron’s City Destek",
  description: "Baron’s City oyunu için destek bilgileri, sık sorulan sorular ve iletişim."
});

export default function TurkishArena2dSupportPage() {
  return <Arena2dSupport locale="tr" />;
}
