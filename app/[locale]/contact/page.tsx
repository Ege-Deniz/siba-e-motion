import type { Metadata } from "next";
import { SHOWROOM } from "@/lib/format";
import { isLiveLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return {
    title: t(lang, "contactTitle"),
    description: SHOWROOM.addressFull.en,
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = isLiveLocale(locale) ? locale : "en";
  return (
    <article className="contact-page">
      <p className="mono kicker">{t(lang, "contactKicker")}</p>
      <h1>{t(lang, "contactTitle")}</h1>
      <div className="contact-grid">
        <div>
          <p className="deck">{SHOWROOM.addressFull[lang === "tr" ? "tr" : "en"]}</p>
          <p>
            <a href={`tel:${SHOWROOM.phone}`}>{SHOWROOM.phoneLabel}</a>
          </p>
          <p>
            <a href={`mailto:${SHOWROOM.email}`}>{SHOWROOM.email}</a>
          </p>
          <p>
            <a href={SHOWROOM.maps}>{t(lang, "map")}</a>
          </p>
          <p className="row-gap">
            <a href={SHOWROOM.instagram}>{t(lang, "instagram")}</a>
            <a href={SHOWROOM.facebook}>{t(lang, "facebook")}</a>
          </p>
        </div>
        <div className="hours">
          <p>
            <span>{t(lang, "hoursWeek")}</span>
            <span className="mono">{t(lang, "hoursWeekValue")}</span>
          </p>
          <p>
            <span>{t(lang, "hoursSat")}</span>
            <span className="mono">{t(lang, "hoursSatValue")}</span>
          </p>
          <p>
            <span>{t(lang, "hoursSun")}</span>
            <span className="mono">{t(lang, "hoursSunValue")}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
