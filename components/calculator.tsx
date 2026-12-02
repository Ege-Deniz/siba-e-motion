"use client";

import { useMemo, useState } from "react";
import { models } from "@/lib/catalog";
import { formatGBP, formatNumber } from "@/lib/format";
import { t, tx } from "@/lib/i18n";
import { useApp } from "./providers";

export function Calculator({ variant = "full" }: { variant?: "full" | "compact" }) {
  const { locale } = useApp();
  const options = models.filter((model) => model.powertrain !== "diesel");
  const [slug, setSlug] = useState("geely-ex5");
  const model = options.find((item) => item.slug === slug) ?? options[0];
  const [km, setKm] = useState(12000);
  const [tariff, setTariff] = useState(0.18);
  const [litres, setLitres] = useState(7.2);
  const [pump, setPump] = useState(1.25);
  const [share, setShare] = useState(70);
  const [manualKwh, setManualKwh] = useState(18);

  const kwh = model.kwhPer100 ?? manualKwh;
  const result = useMemo(() => {
    const electricKm = model.powertrain === "reev" ? km * (share / 100) : km;
    const fuelKm = model.powertrain === "reev" ? km - electricKm : 0;
    const current = (electricKm / 100) * kwh * tariff + (fuelKm / 100) * litres * pump;
    const fuel = (km / 100) * litres * pump;
    return { current, fuel, saved: fuel - current };
  }, [km, kwh, litres, model.powertrain, pump, share, tariff]);

  const basis =
    model.kwhBasis === "wltp"
      ? t(locale, "basisWltp")
      : model.kwhBasis === "nedc"
        ? t(locale, "basisNedc")
        : model.kwhBasis === "stated"
          ? t(locale, "basisStated")
          : t(locale, "basisMissing");

  const ringMax = 600;
  const ringKm = model.rangeKm ?? 0;
  const pct = Math.max(0, Math.min(1, ringKm / ringMax));
  const circ = 2 * Math.PI * 52;

  return (
    <section className={`calc${variant === "compact" ? " is-compact" : ""}`} id="range">
      <div className="section-intro">
        <p className="mono kicker">{t(locale, "rangeKicker")}</p>
        <h2>{t(locale, "rangeTitle")}</h2>
        <p className="deck">{t(locale, "rangeDeck")}</p>
      </div>
      <div className="calc-grid">
        <div className="calc-readout">
          <svg viewBox="0 0 120 120" className="dial" aria-hidden="true">
            <circle cx="60" cy="60" r="52" />
            <circle
              cx="60"
              cy="60"
              r="52"
              className="dial-value"
              strokeDasharray={`${circ * pct} ${circ}`}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="dial-copy">
            <p className="dial-num">{model.rangeKm ? formatNumber(model.rangeKm, locale) : "—"}</p>
            <p className="mono">{tx(locale, model.rangeLabel)}</p>
          </div>
          <p className="saving-label mono">{t(locale, "saving")}</p>
          <p className={`saving-num${result.saved < 0 ? " is-neg" : ""}`}>
            {formatGBP(Math.abs(result.saved), locale)}
          </p>
          <div className="split mono">
            <span>
              {t(locale, "evCost")} {formatGBP(result.current, locale)}
            </span>
            <span>
              {t(locale, "fuelCost")} {formatGBP(result.fuel, locale)}
            </span>
          </div>
          <p className="fine">{basis}</p>
        </div>
        <form className="calc-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            {t(locale, "selectModel")}
            <select value={model.slug} onChange={(event) => setSlug(event.target.value)}>
              {options.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.brand} {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t(locale, "annualKm")}
            <input type="range" min={4000} max={40000} step={500} value={km} onChange={(event) => setKm(Number(event.target.value))} />
            <span className="mono">{formatNumber(km, locale)} km</span>
          </label>
          <label>
            {t(locale, "tariff")}
            <input type="number" min={0} step={0.01} value={tariff} onChange={(event) => setTariff(Number(event.target.value))} />
            <span className="mono">{t(locale, "perKwh")}</span>
          </label>
          {model.kwhPer100 == null && (
            <label>
              {t(locale, "kwhInput")}
              <input type="number" min={5} max={40} step={0.1} value={manualKwh} onChange={(event) => setManualKwh(Number(event.target.value))} />
              <span className="mono">kWh / 100 km</span>
            </label>
          )}
          {model.powertrain === "reev" && (
            <label>
              {t(locale, "electricShare")}
              <input type="range" min={0} max={100} value={share} onChange={(event) => setShare(Number(event.target.value))} />
              <span className="mono">{share}%</span>
            </label>
          )}
          <label>
            {t(locale, "fuelUse")}
            <input type="number" min={1} step={0.1} value={litres} onChange={(event) => setLitres(Number(event.target.value))} />
            <span className="mono">{t(locale, "per100")}</span>
          </label>
          <label>
            {t(locale, "pump")}
            <input type="number" min={0} step={0.01} value={pump} onChange={(event) => setPump(Number(event.target.value))} />
            <span className="mono">{t(locale, "perL")}</span>
          </label>
          <p className="fine">{t(locale, "assumption")}</p>
        </form>
      </div>
    </section>
  );
}
