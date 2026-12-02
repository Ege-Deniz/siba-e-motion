import Link from "next/link";
import { activeSpecs } from "@/lib/config";
import { cdn, SHOWROOM } from "@/lib/format";
import { t, tx } from "@/lib/i18n";
import type { Locale, Model } from "@/lib/types";

export function Chapters({ model, locale }: { model: Model; locale: Locale }) {
  return (
    <section className="chapters">
      <p className="mono kicker">{t(locale, "chapters")}</p>
      {model.chapters.map((chapter, index) => (
        <article key={chapter.image} className={index % 2 ? "chapter is-flip" : "chapter"}>
          <div>
            <p className="mono">
              {String(index + 1).padStart(2, "0")} — {tx(locale, chapter.eyebrow)}
            </p>
            <h2>{tx(locale, chapter.title)}</h2>
            <p>{tx(locale, chapter.text)}</p>
            <ul>
              {chapter.items.map((item) => (
                <li key={item.en}>{tx(locale, item)}</li>
              ))}
            </ul>
          </div>
          <img src={cdn(chapter.image)} alt={tx(locale, chapter.title)} />
        </article>
      ))}
    </section>
  );
}

export function Gallery({ model, locale }: { model: Model; locale: Locale }) {
  if (model.gallery.length === 0) return null;
  return (
    <section className="gallery">
      <p className="mono kicker">{t(locale, "gallery")}</p>
      <div className="gallery-track">
        {model.gallery.map((src) => (
          <img key={src} src={cdn(src)} alt={`${model.brand} ${model.name}`} />
        ))}
      </div>
    </section>
  );
}

export function SpecBlock({ model, locale }: { model: Model; locale: Locale }) {
  const specs = activeSpecs(model, model.variants[0]?.id ?? null);
  return (
    <section className="spec-block">
      <p className="mono kicker">{model.variants.some((item) => item.specs) ? t(locale, "variantSpecs") : t(locale, "sharedSpecs")}</p>
      <div className="spec-grid">
        {specs.map((item) => (
          <div key={item.k.en}>
            <span className="mono">{tx(locale, item.k)}</span>
            <strong>{tx(locale, item.v)}</strong>
          </div>
        ))}
        <div>
          <span className="mono">{t(locale, "warranty")}</span>
          <strong>{tx(locale, model.warrantyVehicle)}</strong>
        </div>
        <div>
          <span className="mono">{t(locale, "battery")}</span>
          <strong>{tx(locale, model.warrantyBattery)}</strong>
        </div>
      </div>
      <p className="fine warranty-strip">{t(locale, "warrantyStrip")}</p>
    </section>
  );
}

export function ShowroomBand({ locale }: { locale: Locale }) {
  return (
    <section className="showroom-band">
      <div>
        <p className="mono kicker">{t(locale, "contactKicker")}</p>
        <h2>{t(locale, "contactTitle")}</h2>
        <p className="deck">{SHOWROOM.addressFull[locale === "tr" ? "tr" : "en"]}</p>
      </div>
      <div className="hours">
        <p>
          <span>{t(locale, "hoursWeek")}</span>
          <span className="mono">{t(locale, "hoursWeekValue")}</span>
        </p>
        <p>
          <span>{t(locale, "hoursSat")}</span>
          <span className="mono">{t(locale, "hoursSatValue")}</span>
        </p>
        <p>
          <span>{t(locale, "hoursSun")}</span>
          <span className="mono">{t(locale, "hoursSunValue")}</span>
        </p>
      </div>
      <div className="row-gap">
        <Link href={`/${locale}/contact`}>{t(locale, "navShowroom")}</Link>
        <a href={SHOWROOM.maps}>{t(locale, "map")}</a>
        <a href={`tel:${SHOWROOM.phone}`}>{SHOWROOM.phoneLabel}</a>
      </div>
    </section>
  );
}
