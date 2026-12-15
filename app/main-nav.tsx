"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";
import { GithubIcon, YoutubeIcon } from "./icons";
import { links } from "./site-config";
import { localeFromPath } from "./locale";

const NAV = {
  tr: {
    appsHref: "/tr/apps/",
    appsLabel: "Uygulamalar",
    sitesHref: "/tr/sites/",
    sitesLabel: "Web Siteleri",
    gamesHref: "/tr/games/",
    gamesLabel: "Oyunlar",
    contactHref: "/tr/#iletisim",
    contactLabel: "İletişim"
  },
  en: {
    appsHref: "/en/apps/",
    appsLabel: "Apps",
    sitesHref: "/en/sites/",
    sitesLabel: "Websites",
    gamesHref: "/en/games/",
    gamesLabel: "Games",
    contactHref: "/en/#contact",
    contactLabel: "Contact"
  }
} as const;

export default function MainNav() {
  const pathname = usePathname();
  const nav = NAV[localeFromPath(pathname)];
  const isAppsRoute = pathname.includes("/apps");
  const isSitesRoute = pathname.includes("/sites");
  const isGamesRoute = pathname.includes("/games");

  return (
    <nav className="nav" aria-label="Ana menü">
      <div className="nav-links">
        <Link className={`nav-link ${isAppsRoute ? "active" : ""}`} href={nav.appsHref}>
          {nav.appsLabel}
        </Link>
        <Link className={`nav-link ${isSitesRoute ? "active" : ""}`} href={nav.sitesHref}>
          {nav.sitesLabel}
        </Link>
        <Link className={`nav-link ${isGamesRoute ? "active" : ""}`} href={nav.gamesHref}>
          {nav.gamesLabel}
        </Link>
        <Link className="nav-link" href={nav.contactHref}>
          {nav.contactLabel}
        </Link>
      </div>
      <a className="icon-btn nav-social" href={links.github} aria-label="GitHub">
        <GithubIcon />
      </a>
      <a className="icon-btn nav-social" href={links.youtube} aria-label="YouTube">
        <YoutubeIcon />
      </a>
      <LanguageSwitcher />
      <ThemeToggle />
    </nav>
  );
}
