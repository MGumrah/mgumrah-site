import MinikParmakSupport from "../../../../minikparmak-support";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "tr",
  path: "/games/minikparmak/support",
  title: "MinikParmak Destek",
  description: "MinikParmak çocuk uygulaması için destek bilgileri, sık sorulan sorular ve iletişim."
});

export default function MinikParmakSupportPage() {
  return <MinikParmakSupport locale="tr" />;
}
