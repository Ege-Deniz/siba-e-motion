"use client";

import { useMemo, useState } from "react";
import { getModel } from "@/lib/catalog";
import { activePrice, formatGBP, mailtoHref, SHOWROOM, whatsappHref } from "@/lib/format";
import { powertrainLabel, t } from "@/lib/i18n";
import { useApp } from "./providers";

export function InquiryDrawer() {
  const { locale, config, inquiryOpen, setInquiryOpen } = useApp();
  const model = getModel(config.slug);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  const colour = model?.colours.find((item) => item.id === config.colourId) ?? null;
  const interior = model?.interiors.find((item) => item.id === config.interiorId) ?? null;
  const variant = model?.variants.find((item) => item.id === config.variantId) ?? null;

  const message = useMemo(() => {
    if (!model) return "";
    const lines = [
      locale === "tr" ? "SIBA E-Motion — test sürüşü" : "SIBA E-Motion — test drive",
      `${model.brand} ${model.name}`,
      powertrainLabel(locale, model.powertrain),
      variant ? `${t(locale, "trim")}: ${variant.label}` : "",
      colour ? `${t(locale, "paint")}: ${colour.name}` : "",
      interior ? `${t(locale, "cabin")}: ${interior.name}` : "",
      `${t(locale, "price")}: ${formatGBP(activePrice(model, variant?.id ?? null), locale)}`,
      name ? `${t(locale, "yourName")}: ${name}` : "",
      phone ? `${t(locale, "yourPhone")}: ${phone}` : "",
      note,
      SHOWROOM.address[locale === "tr" ? "tr" : "en"],
    ];
    return lines.filter(Boolean).join("\n");
  }, [colour, interior, locale, model, name, note, phone, variant]);

  if (!inquiryOpen || !model) return null;

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-scrim" aria-label={t(locale, "close")} onClick={() => setInquiryOpen(false)} />
      <aside className="drawer inquiry" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
        <header className="drawer-head">
          <div>
            <p className="mono kicker">{t(locale, "configure")}</p>
            <h2 id="inquiry-title">{t(locale, "inquiryTitle")}</h2>
          </div>
          <button type="button" className="ghost" onClick={() => setInquiryOpen(false)}>
            {t(locale, "close")}
          </button>
        </header>
        <p className="deck">{t(locale, "inquiryDeck")}</p>
        <dl className="config-sheet">
          <div>
            <dt>{model.brand}</dt>
            <dd>{model.name}</dd>
          </div>
          {variant && (
            <div>
              <dt>{t(locale, "trim")}</dt>
              <dd>{variant.label}</dd>
            </div>
          )}
          <div>
            <dt>{t(locale, "paint")}</dt>
            <dd>{colour ? colour.name : "—"}</dd>
          </div>
          <div>
            <dt>{t(locale, "cabin")}</dt>
            <dd>{interior ? interior.name : "—"}</dd>
          </div>
          <div>
            <dt>{t(locale, "price")}</dt>
            <dd>{formatGBP(activePrice(model, variant?.id ?? null), locale)}</dd>
          </div>
        </dl>
        <form
          className="inquiry-form"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
          }}
        >
          <label>
            {t(locale, "yourName")}
            <input value={name} onChange={(event) => setName(event.target.value)} name="name" autoComplete="name" />
          </label>
          <label>
            {t(locale, "yourPhone")}
            <input value={phone} onChange={(event) => setPhone(event.target.value)} name="phone" autoComplete="tel" inputMode="tel" />
          </label>
          <label>
            {t(locale, "note")}
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} placeholder={t(locale, "formNote")} />
          </label>
          <button type="submit" className="solid">
            {t(locale, "sendWhatsapp")}
          </button>
          <a className="ghost" href={mailtoHref(model.name, message)}>
            {t(locale, "sendEmail")}
          </a>
        </form>
        <p className="mono fine">
          {SHOWROOM.phoneLabel}
          <br />
          {SHOWROOM.address[locale === "tr" ? "tr" : "en"]}
        </p>
      </aside>
    </div>
  );
}
