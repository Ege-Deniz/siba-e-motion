"use client";

import Link from "next/link";
import { SHOWROOM } from "@/lib/format";
import { t } from "@/lib/i18n";
import { Mark } from "./mark";
import { useApp } from "./providers";

export function Footer() {
  const { locale } = useApp();
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Mark />
        <p>{t(locale, "footerNote")}</p>
      </div>
      <div>
        <p className="mono kicker">{t(locale, "addressLabel")}</p>
        <p>{SHOWROOM.addressFull[locale === "tr" ? "tr" : "en"]}</p>
        <p>
          <a href={`tel:${SHOWROOM.phone}`}>{SHOWROOM.phoneLabel}</a>
        </p>
        <p>
          <a href={`mailto:${SHOWROOM.email}`}>{SHOWROOM.email}</a>
        </p>
      </div>
      <div>
        <p className="mono kicker">{t(locale, "hoursLabel")}</p>
        <p>
          {t(locale, "hoursWeek")} · {t(locale, "hoursWeekValue")}
        </p>
        <p>
          {t(locale, "hoursSat")} · {t(locale, "hoursSatValue")}
        </p>
        <p>
          {t(locale, "hoursSun")} · {t(locale, "hoursSunValue")}
        </p>
      </div>
      <div className="footer-links">
        <Link href={`/${locale}/models`}>{t(locale, "navLineup")}</Link>
        <Link href={`/${locale}/price-list`}>{t(locale, "navPrices")}</Link>
        <Link href={`/${locale}/range`}>{t(locale, "navRange")}</Link>
        <Link href={`/${locale}/contact`}>{t(locale, "navShowroom")}</Link>
        <a href={SHOWROOM.instagram}>{t(locale, "instagram")}</a>
        <a href={SHOWROOM.facebook}>{t(locale, "facebook")}</a>
      </div>
      <p className="footer-rights mono">{t(locale, "rights")}</p>
    </footer>
  );
}
