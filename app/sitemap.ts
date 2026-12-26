import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-metadata";

export const dynamic = "force-static";

const paths = [
  "/",
  "/apps/",
  "/apps/teknosales/",
  "/apps/teknosales/download/",
  "/apps/teknosales/privacy/",
  "/apps/teknosales/support/",
  "/apps/teknosales/screens/",
  "/apps/teknoportal/",
  "/apps/teknoportal/download/",
  "/apps/teknoportal/privacy/",
  "/apps/teknoportal/privacy-microsoft-store/",
  "/apps/teknoportal/support/",
  "/apps/teknoportal/screens/",
  "/apps/tomar/",
  "/apps/tomar/privacy/",
  "/apps/tomar/support/",
  "/apps/gumrahsaha/",
  "/apps/gumrahsaha/privacy/",
  "/apps/gumrahsaha/support/",
  "/apps/gumrahsaha/screens/",
  "/sites/",
  "/sites/sevcanhome/",
  "/sites/mgumrah/",
  "/sites/balim/",
  "/games/",
  "/games/arena2d/privacy/",
  "/games/arena2d/delete-account/",
  "/games/arena2d/terms/",
  "/games/arena2d/support/",
  "/games/gezegen/privacy/",
  "/games/gezegen/support/",
  "/games/halka/privacy/",
  "/games/halka/support/",
  "/games/minikparmak/privacy/",
  "/games/minikparmak/support/",
  "/games/prismfit/privacy/",
  "/games/prismfit/support/",
  "/games/tugla/privacy/",
  "/games/tugla/support/"
];

function url(locale: "tr" | "en", path: string) {
  return `${SITE_URL}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    for (const locale of ["tr", "en"] as const) {
      entries.push({
        url: url(locale, path),
        lastModified: now,
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.7,
        alternates: {
          languages: {
            tr: url("tr", path),
            en: url("en", path)
          }
        }
      });
    }
  }

  return entries;
}
