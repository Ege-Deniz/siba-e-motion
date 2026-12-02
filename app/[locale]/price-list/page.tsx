import type { Metadata } from "next";
import Link from "next/link";
import { models } from "@/lib/catalog";
import { formatGBP } from "@/lib/format";
import { isLiveLocale, powertrainLabel, t, tx } from "@/lib/i18n";
import type { Locale, Powertrain } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return { title: t(lang, "priceTitle"), description: t(lang, "priceNote") };
}

const groups: Array<{ id: Powertrain; key: "groupEv" | "groupReev" | "groupDiesel" }> = [
  { id: "ev", key: "groupEv" },
  { id: "reev", key: "groupReev" },
  { id: "diesel", key: "groupDiesel" },
];

export default async function PricePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = isLiveLocale(locale) ? locale : "en";
  return (
    <article className="price-page">
      <p className="mono kicker">{t(lang, "priceKicker")}</p>
      <h1>{t(lang, "priceTitle")}</h1>
      <p className="deck">{t(lang, "priceNote")}</p>
      {groups.map((group) => (
        <section key={group.id} className="price-group">
          <h2>{t(lang, group.key)}</h2>
          <table className="price-table">
            <thead>
              <tr>
                <th>{t(lang, "navLineup")}</th>
                <th>{t(lang, "range")}</th>
                <th>{t(lang, "price")}</th>
              </tr>
            </thead>
            <tbody>
              {models
                .filter((model) => model.powertrain === group.id)
                .map((model) => (
                  <tr key={model.slug}>
                    <td>
                      <Link href={`/${lang}/models/${model.slug}`}>
                        {model.brand} {model.name}
                      </Link>
                      <div className="fine">
                        {tx(lang, model.segment)} · {powertrainLabel(lang, model.powertrain)}
                        {model.variants.length > 1
                          ? ` · ${model.variants.map((item) => `${item.label} ${formatGBP(item.price, lang)}`).join(" / ")}`
                          : ""}
                      </div>
                    </td>
                    <td>{tx(lang, model.rangeLabel)}</td>
                    <td>{formatGBP(model.price, lang)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </article>
  );
}
