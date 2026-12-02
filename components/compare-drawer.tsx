"use client";

import Link from "next/link";
import { getModel } from "@/lib/catalog";
import { activePrice, cdn, formatGBP } from "@/lib/format";
import { powertrainLabel, t, tx } from "@/lib/i18n";
import type { Locale, Model } from "@/lib/types";
import { useApp } from "./providers";

function cells(models: Model[], locale: Locale) {
  const cycles = new Set(models.map((model) => model.rangeCycle));
  const rangeComparable = cycles.size === 1 && !cycles.has(null);
  return [
    {
      key: "price",
      label: t(locale, "price"),
      values: models.map((model) => formatGBP(activePrice(model, model.variants[0]?.id ?? null), locale)),
      best: indexOfMin(models.map((model) => model.price)),
    },
    {
      key: "pt",
      label: t(locale, "powertrain"),
      values: models.map((model) => powertrainLabel(locale, model.powertrain)),
      best: -1,
    },
    {
      key: "range",
      label: t(locale, "range"),
      values: models.map((model) => tx(locale, model.rangeLabel)),
      best: rangeComparable ? indexOfMax(models.map((model) => model.rangeKm ?? -1)) : -1,
      note: !rangeComparable && models.length > 1 ? t(locale, "mixedCycle") : "",
    },
    {
      key: "power",
      label: t(locale, "power"),
      values: models.map((model) => tx(locale, model.power)),
      best: -1,
    },
    {
      key: "accel",
      label: t(locale, "accel"),
      values: models.map((model) => (model.accel ? `${model.accel} s` : "—")),
      best: indexOfMin(models.map((model) => (model.accel ? Number(model.accel) : Number.POSITIVE_INFINITY))),
    },
    {
      key: "seats",
      label: t(locale, "seats"),
      values: models.map((model) => String(model.seats)),
      best: -1,
    },
    {
      key: "payload",
      label: t(locale, "payload"),
      values: models.map((model) => model.payload ?? "—"),
      best: -1,
    },
    {
      key: "battery",
      label: t(locale, "battery"),
      values: models.map((model) => tx(locale, model.warrantyBattery)),
      best: -1,
    },
  ];
}

function indexOfMin(values: number[]) {
  let best = -1;
  let score = Number.POSITIVE_INFINITY;
  values.forEach((value, index) => {
    if (Number.isFinite(value) && value < score) {
      score = value;
      best = index;
    }
  });
  return best;
}

function indexOfMax(values: number[]) {
  let best = -1;
  let score = Number.NEGATIVE_INFINITY;
  values.forEach((value, index) => {
    if (value > score) {
      score = value;
      best = index;
    }
  });
  return best;
}

export function CompareDrawer() {
  const { locale, compare, compareOpen, setCompareOpen, toggleCompare, clearCompare, loadModel, setInquiryOpen } = useApp();
  const picked = compare.map((slug) => getModel(slug)).filter((model): model is Model => Boolean(model));
  if (!compareOpen) return null;
  const rows = cells(picked, locale);

  return (
    <div className="drawer-root compare-root">
      <button type="button" className="drawer-scrim" aria-label={t(locale, "close")} onClick={() => setCompareOpen(false)} />
      <aside className="drawer compare" role="dialog" aria-modal="true" aria-labelledby="compare-title">
        <header className="drawer-head">
          <div>
            <p className="mono kicker">02 — 03</p>
            <h2 id="compare-title">{t(locale, "compareTitle")}</h2>
          </div>
          <div className="row-gap">
            {picked.length > 0 && (
              <button type="button" className="ghost" onClick={clearCompare}>
                {t(locale, "clear")}
              </button>
            )}
            <button type="button" className="ghost" onClick={() => setCompareOpen(false)}>
              {t(locale, "close")}
            </button>
          </div>
        </header>
        {picked.length === 0 ? (
          <p className="deck">{t(locale, "compareEmpty")}</p>
        ) : (
          <>
            <p className="deck">{t(locale, "compareHint")}</p>
            <div className="compare-grid" style={{ "--cols": picked.length } as React.CSSProperties}>
              <div className="compare-label" />
              {picked.map((model) => (
                <div key={model.slug} className="compare-car">
                  <img src={cdn(model.hero)} alt="" />
                  <p className="mono">{model.brand}</p>
                  <strong>{model.name}</strong>
                  <div className="row-gap">
                    <Link href={`/${locale}/models/${model.slug}`} onClick={() => loadModel(model.slug)}>
                      {t(locale, "viewModel")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        loadModel(model.slug);
                        setInquiryOpen(true);
                        setCompareOpen(false);
                      }}
                    >
                      {t(locale, "inquire")}
                    </button>
                    <button type="button" onClick={() => toggleCompare(model.slug)}>
                      {t(locale, "remove")}
                    </button>
                  </div>
                </div>
              ))}
              {rows.map((row) => (
                <div key={row.key} className="compare-row">
                  <div className="compare-label">
                    {row.label}
                    {"note" in row && row.note ? <small>{row.note}</small> : null}
                  </div>
                  {row.values.map((value, index) => (
                    <div key={`${row.key}-${picked[index].slug}`} className={index === row.best ? "is-best" : ""}>
                      {index === row.best ? <em>{value}</em> : value}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
