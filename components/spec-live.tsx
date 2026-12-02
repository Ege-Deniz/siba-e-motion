"use client";

import { getModel } from "@/lib/catalog";
import { activeSpecs } from "@/lib/config";
import { t, tx } from "@/lib/i18n";
import { useApp } from "./providers";

export function SpecLive({ slug }: { slug: string }) {
  const { locale, config } = useApp();
  const model = getModel(slug);
  if (!model) return null;
  const variantId = config.slug === slug ? config.variantId : (model.variants[0]?.id ?? null);
  const specs = activeSpecs(model, variantId);
  const variant = model.variants.find((item) => item.id === variantId);
  return (
    <section className="spec-block">
      <p className="mono kicker">
        {variant?.specs ? `${t(locale, "variantSpecs")} · ${variant.label}` : t(locale, "sharedSpecs")}
      </p>
      <div className="spec-grid">
        {specs.map((item) => (
          <div key={`${item.k.en}-${item.v.en}`}>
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
