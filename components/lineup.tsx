"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { models } from "@/lib/catalog";
import { cdn, formatGBP, powertrainRank } from "@/lib/format";
import { powertrainLabel, t, tx } from "@/lib/i18n";
import type { Powertrain } from "@/lib/types";
import { useApp } from "./providers";

const filters: Array<"all" | Powertrain> = ["all", "ev", "reev", "diesel"];

export function Lineup({ id = "lineup" }: { id?: string }) {
  const { locale, compare, toggleCompare, loadModel, setInquiryOpen } = useApp();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [active, setActive] = useState(models[0]?.slug ?? "");

  const visible = useMemo(() => {
    return models
      .filter((model) => (filter === "all" ? true : model.powertrain === filter))
      .slice()
      .sort((a, b) => powertrainRank(a.powertrain) - powertrainRank(b.powertrain) || Number(a.commercial) - Number(b.commercial) || a.price - b.price);
  }, [filter]);

  const preview = visible.find((model) => model.slug === active) ?? visible[0];

  return (
    <section className="lineup" id={id}>
      <div className="section-intro">
        <p className="mono kicker">{t(locale, "lineupKicker")}</p>
        <h2>{t(locale, "lineupTitle")}</h2>
        <p className="deck">{t(locale, "lineupDeck")}</p>
        <div className="filters" role="tablist">
          {filters.map((item) => (
            <button key={item} type="button" className={filter === item ? "is-on" : ""} onClick={() => setFilter(item)}>
              {item === "all" ? t(locale, "filterAll") : item === "ev" ? t(locale, "filterEv") : item === "reev" ? t(locale, "filterReev") : t(locale, "filterDiesel")}
              <span className="mono">{item === "all" ? models.length : models.filter((model) => model.powertrain === item).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lineup-layout">
        <div className="lineup-rows">
          {visible.map((model, index) => {
            const showRule = index === 0 || visible[index - 1].powertrain !== model.powertrain;
            return (
              <div key={model.slug}>
                {showRule && (
                  <p className="group-label mono">
                    {model.powertrain === "diesel" ? t(locale, "groupDiesel") : model.powertrain === "reev" ? t(locale, "groupReev") : t(locale, "groupEv")}
                  </p>
                )}
                <article
                  className={preview?.slug === model.slug ? "line-row is-on" : "line-row"}
                  onMouseEnter={() => setActive(model.slug)}
                  onFocus={() => setActive(model.slug)}
                >
                  <Link href={`/${locale}/models/${model.slug}`} onClick={() => loadModel(model.slug)} className="line-main">
                    <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{model.name}</strong>
                      <small>
                        {model.brand} · {tx(locale, model.segment)} · {powertrainLabel(locale, model.powertrain)}
                      </small>
                    </span>
                    <span className="line-range">{tx(locale, model.rangeLabel)}</span>
                    <span className="line-price">{formatGBP(model.price, locale)}</span>
                  </Link>
                  <button type="button" className="ghost" onClick={() => toggleCompare(model.slug)}>
                    {compare.includes(model.slug) ? t(locale, "compared") : t(locale, "compare")}
                  </button>
                </article>
              </div>
            );
          })}
        </div>
        {preview && (
          <aside className="lineup-preview">
            <img src={cdn(preview.hero)} alt={`${preview.brand} ${preview.name}`} />
            <p className="mono">{preview.brand}</p>
            <h3>{preview.name}</h3>
            <p>{tx(locale, preview.tagline)}</p>
            {preview.powertrain === "diesel" && <p className="honest">{t(locale, "dieselHonest")}</p>}
            {preview.powertrain === "reev" && <p className="honest">{t(locale, "reevHonest")}</p>}
            <div className="row-gap">
              <Link href={`/${locale}/models/${preview.slug}`} onClick={() => loadModel(preview.slug)}>
                {t(locale, "viewModel")}
              </Link>
              <button
                type="button"
                onClick={() => {
                  loadModel(preview.slug);
                  setInquiryOpen(true);
                }}
              >
                {t(locale, "inquire")}
              </button>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
