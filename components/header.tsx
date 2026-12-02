"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LIVE_LOCALES } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { Mark } from "./mark";
import { useApp } from "./providers";
import { usePathname } from "next/navigation";

const links = [
  ["navLineup", "/models"],
  ["navRange", "/range"],
  ["navPrices", "/price-list"],
  ["navAbout", "/about"],
  ["navShowroom", "/contact"],
] as const;

export function Header() {
  const { locale, setInquiryOpen, menuOpen, setMenuOpen, setCompareOpen } = useApp();
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  function swap(next: string) {
    const parts = pathname.split("/");
    parts[1] = next;
    return parts.join("/") || `/${next}`;
  }

  return (
    <header className={solid || menuOpen ? "site-header is-solid" : "site-header"}>
      <a className="skip" href="#content">
        {t(locale, "skip")}
      </a>
      <Link href={`/${locale}`} className="brand-link" aria-label="SIBA E-Motion">
        <Mark />
      </Link>
      <nav className="desk-nav" aria-label="Primary">
        {links.map(([key, href]) => (
          <Link key={key} href={`/${locale}${href}`} className={pathname.includes(href) ? "is-on" : ""}>
            {t(locale, key)}
          </Link>
        ))}
      </nav>
      <div className="header-tools">
        <div className="locale-switch" aria-label={t(locale, "language")}>
          {LIVE_LOCALES.map((code) => (
            <Link key={code} href={swap(code)} className={code === locale ? "is-on" : ""} hrefLang={code}>
              {code.toUpperCase()}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="solid header-book"
          onClick={() => {
            setCompareOpen(false);
            setInquiryOpen(true);
          }}
        >
          {t(locale, "inquire")}
        </button>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t(locale, "close") : t(locale, "menu")}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-menu">
          {links.map(([key, href], index) => (
            <Link key={key} href={`/${locale}${href}`}>
              <span className="mono">{String(index + 1).padStart(2, "0")}</span>
              {t(locale, key)}
            </Link>
          ))}
<button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setInquiryOpen(true);
              }}
            >
              <span className="mono">06</span>
              {t(locale, "inquire")}
            </button>
        </div>
      )}
    </header>
  );
}
