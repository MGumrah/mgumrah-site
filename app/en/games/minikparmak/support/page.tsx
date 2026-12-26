import MinikParmakSupport from "../../../../minikparmak-support";
import { buildMetadata } from "../../../../site-metadata";

export const metadata = buildMetadata({
  locale: "en",
  path: "/games/minikparmak/support",
  title: "MinikParmak Support",
  description: "Support information, frequently asked questions and contact for the MinikParmak children’s app."
});

export default function MinikParmakSupportPage() {
  return <MinikParmakSupport locale="en" />;
}
