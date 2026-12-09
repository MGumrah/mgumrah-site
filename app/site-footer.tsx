"use client";

import { usePathname } from "next/navigation";
import { hasOwnShell, isBareRoute, links } from "./site-config";
import { localeFromPath } from "./locale";

const copy = {
  tr: {
    rights: "© 2026 MEHMET GÜMRAH · ŞAHIS İŞLETMESİ",
    build: "DENİZLİ'DE YAPILDI"
  },
  en: {
    rights: "© 2026 MEHMET GUMRAH · SOLE PROPRIETORSHIP",
    build: "BUILT IN DENIZLI"
  }
};

export default function SiteFooter() {
  const pathname = usePathname();
  const t = copy[localeFromPath(pathname)];

  if (hasOwnShell(pathname) || isBareRoute(pathname)) return null;

  return (
    <footer className="site-footer">
      <div className="container ftr-inner">
        <span>{t.rights}</span>
        <span className="ftr-cluster">
          <a href={`mailto:${links.email}`}>{links.email}</a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a href={links.youtube} target="_blank" rel="noreferrer">
            YOUTUBE
          </a>
        </span>
        <span>{t.build}</span>
      </div>
    </footer>
  );
}
