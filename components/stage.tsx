"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { brands, getModel } from "@/lib/catalog";
import { allowedInteriors, defaultsFor } from "@/lib/config";
import { activePrice, cdn, formatGBP, frameIndex, spinSrc } from "@/lib/format";
import { powertrainLabel, t, tx } from "@/lib/i18n";
import type { Model } from "@/lib/types";
import { useApp } from "./providers";

const StudioCanvas = dynamic(() => import("./studio-canvas"), { ssr: false });

const HERO_FRAME = 4;

function paintOf(model: Model, colourId: string | null): string {
  return model.colours.find((item) => item.id === colourId)?.hex ?? "#d5dde8";
}

export function Stage({ mode, slug }: { mode: "home" | "model"; slug?: string }) {
  const reduced = useReducedMotion() ?? false;
  const params = useSearchParams();
  const { locale, config, patchConfig, loadModel, compare, toggleCompare, setInquiryOpen } = useApp();
  const model = getModel(slug ?? config.slug) ?? getModel("geely-ex5")!;
  const aligned = config.slug === model.slug;
  const colourId = aligned ? config.colourId : (model.colours[0]?.id ?? null);
  const variantId = aligned ? config.variantId : (model.variants[0]?.id ?? null);
  const interiorId = aligned ? config.interiorId : null;
  const view = aligned ? config.view : "exterior";
  const colour = model.colours.find((item) => item.id === colourId) ?? model.colours[0] ?? null;
  const interiors = allowedInteriors(model, colour?.id ?? null);
  const interior = interiors.find((item) => item.id === interiorId) ?? interiors[0] ?? null;
  const variant = model.variants.find((item) => item.id === variantId) ?? model.variants[0] ?? null;
  const canSpin = Boolean(model.spin && colour?.spinDir && view === "exterior");

  const [frame, setFrame] = useState(HERO_FRAME);
  const [explore, setExplore] = useState(false);
  const [copied, setCopied] = useState(false);
  const frameRef = useRef(HERO_FRAME);
  const vel = useRef(0);
  const drag = useRef<{ x: number; y: number; active: boolean; spinning: boolean }>({
    x: 0,
    y: 0,
    active: false,
    spinning: false,
  });
  const raf = useRef(0);
  const shift = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    frameRef.current = HERO_FRAME;
    setFrame(HERO_FRAME);
    setExplore(false);
  }, [model.slug]);

  useEffect(() => {
    if (!slug) return;
    const modelNow = getModel(slug);
    if (!modelNow) return;
    const hasQuery = Boolean(params.get("colour") || params.get("interior") || params.get("trim") || params.get("view"));
    if (config.slug === slug && !hasQuery) return;
    const next = defaultsFor(slug);
    const colourFromUrl = params.get("colour");
    const interiorFromUrl = params.get("interior");
    const trimFromUrl = params.get("trim");
    patchConfig({
      slug,
      colourId: modelNow.colours.some((item) => item.id === colourFromUrl) ? colourFromUrl : next.colourId,
      interiorId: modelNow.interiors.some((item) => item.id === interiorFromUrl) ? interiorFromUrl : next.interiorId,
      variantId: modelNow.variants.some((item) => item.id === trimFromUrl) ? trimFromUrl : next.variantId,
      view: params.get("view") === "interior" ? "interior" : next.view,
    });
    // Read the address once per model so later swatch changes are not overwritten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    if (!canSpin || !colour?.spinDir) return;
    let stop = false;
    const dir = colour.spinDir;
    const order = [4, 5, 3, 6, 2, 7, 8, 1, 9, 10, 12, 14, 16, 18, 20, 22, 24, 11, 13, 15, 17, 19, 21, 23];
    const run = async () => {
      for (const n of order) {
        if (stop) return;
        const img = new Image();
        img.decoding = "async";
        img.src = spinSrc(dir, n);
        try {
          await img.decode();
        } catch {
          /* a missed frame should not block the rest */
        }
      }
    };
    void run();
    return () => {
      stop = true;
    };
  }, [canSpin, colour?.spinDir, model.slug]);

  const shownFrame = frameIndex(frame);
  const src = useMemo(() => {
    if (view === "interior" && interior) return cdn(interior.image);
    if (canSpin && colour?.spinDir) return spinSrc(colour.spinDir, shownFrame);
    if (colour?.image) return cdn(colour.image);
    return cdn(model.hero);
  }, [canSpin, colour, view, interior, model.hero, shownFrame]);

  const cutout = view === "interior" ? false : canSpin ? true : Boolean(colour?.cutout);
  const wipeKey = `${model.slug}|${view}|${colour?.id ?? ""}|${interior?.id ?? ""}`;
  const [layers, setLayers] = useState({ under: src, over: src, wipe: false });
  const keyRef = useRef(wipeKey);

  useEffect(() => {
    if (keyRef.current !== wipeKey) {
      keyRef.current = wipeKey;
      setLayers((prev) => ({ under: prev.over, over: src, wipe: !reduced }));
      const timer = window.setTimeout(() => {
        setLayers((prev) => ({ ...prev, wipe: false, under: src }));
      }, 760);
      return () => window.clearTimeout(timer);
    }
    setLayers({ under: src, over: src, wipe: false });
  }, [reduced, src, wipeKey]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function stopInertia() {
    cancelAnimationFrame(raf.current);
    vel.current = 0;
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    drag.current = { x: event.clientX, y: event.clientY, active: true, spinning: false };
    stopInertia();
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current.x = event.clientX;
    drag.current.y = event.clientY;
    if (canSpin && (drag.current.spinning || Math.abs(dx) > Math.abs(dy))) {
      drag.current.spinning = true;
      vel.current = dx;
      frameRef.current -= dx / 18;
      setFrame(frameRef.current);
      setExplore(false);
      return;
    }
    if (!reduced) {
      shift.current = {
        x: Math.max(-18, Math.min(18, shift.current.x + dx * 0.15)),
        y: Math.max(-10, Math.min(10, shift.current.y + dy * 0.08)),
      };
      setParallax({ ...shift.current });
    }
  }

  function onPointerUp() {
    const spinning = drag.current.spinning;
    drag.current.active = false;
    drag.current.spinning = false;
    if (!canSpin || !spinning || reduced) return;
    const tick = () => {
      vel.current *= 0.94;
      if (Math.abs(vel.current) < 0.25) return;
      frameRef.current -= vel.current / 18;
      setFrame(frameRef.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  function chooseColour(id: string) {
    const next = allowedInteriors(model, id);
    const keep = next.some((item) => item.id === interiorId);
    patchConfig({
      slug: model.slug,
      colourId: id,
      interiorId: keep ? interiorId : (next[0]?.id ?? null),
      view: "exterior",
    });
  }

  function chooseInterior(id: string) {
    const picked = model.interiors.find((item) => item.id === id);
    patchConfig({
      slug: model.slug,
      interiorId: id,
      view: "interior",
      variantId: picked?.variantId ?? variantId,
    });
  }

  function chooseVariant(id: string) {
    const paired = model.interiors.find((item) => item.variantId === id);
    patchConfig({ slug: model.slug, variantId: id, interiorId: paired?.id ?? interiorId });
  }

  async function share() {
    const url = new URL(window.location.href);
    if (mode === "home") url.pathname = `/${locale}/models/${model.slug}`;
    if (colour) url.searchParams.set("colour", colour.id);
    if (interior) url.searchParams.set("interior", interior.id);
    if (variant) url.searchParams.set("trim", variant.id);
    url.searchParams.set("view", view);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const price = activePrice(model, variant?.id ?? null);
  const nearHero = Math.abs(shownFrame - HERO_FRAME) <= 1 || shownFrame === 24;
  const showHotspots = mode === "model" && explore && view === "exterior" && (!canSpin || nearHero);
  const paint = paintOf(model, colour?.id ?? null);

  return (
    <section className={`stage${mode === "home" ? " is-home" : " is-model"}`} style={{ "--paint": paint } as React.CSSProperties}>
      <div className="stage-canvas" aria-hidden="true">
        <StudioCanvas color={paint} reduced={reduced} />
      </div>
      <div className="stage-glow" aria-hidden="true" />
      <svg className="current-line" viewBox="0 0 1440 900" aria-hidden="true">
        <path d="M-40 690 C 220 690, 280 430, 540 448 S 980 760, 1500 520" />
      </svg>

      {mode === "home" && (
        <nav className="brand-rail" aria-label={t(locale, "navLineup")}>
          {brands.map((brand, index) => {
            const active = brand.models.includes(model.slug);
            return (
              <div key={brand.id} className={active ? "brand-block is-on" : "brand-block"}>
                <button
                  type="button"
                  className="brand-name"
                  onClick={() => loadModel(brand.models[0])}
                >
                  <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                  {brand.name}
                </button>
                {active && (
                  <div className="brand-models">
                    {brand.models.map((slug) => {
                      const item = getModel(slug);
                      if (!item) return null;
                      return (
                        <button
                          key={slug}
                          type="button"
                          className={slug === model.slug ? "is-on" : ""}
                          onClick={() => loadModel(slug)}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}

      <div
        className={`stage-vehicle${canSpin ? " can-spin" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className={`vehicle-frame frame-${model.frame}${cutout ? " is-cutout" : " is-plate"}`}
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
        >
          <img className="vehicle-under" src={layers.under} alt="" width={model.width} height={model.height} />
          <img
            className={layers.wipe ? "vehicle-over is-wiping" : "vehicle-over"}
            src={layers.over}
            alt={`${model.brand} ${model.name}${colour ? `, ${colour.name}` : ""}`}
            width={model.width}
            height={model.height}
            fetchPriority="high"
            draggable={false}
          />
          {layers.wipe && <span className="sheen" aria-hidden="true" />}
          {cutout && (
            <img className="vehicle-reflect" src={layers.over} alt="" width={model.width} height={model.height} />
          )}
          {showHotspots &&
            model.hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                className="hotspot"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <span className="hotspot-dot" />
                <span className="hotspot-card">
                  <strong>{tx(locale, spot.title)}</strong>
                  <em>{tx(locale, spot.text)}</em>
                </span>
              </button>
            ))}
        </div>
      </div>

      <aside className="stage-spec">
        <p className="mono kicker">{model.brand}</p>
        <p className="spec-name">{model.name}</p>
        <p className="spec-range">{tx(locale, model.rangeLabel)}</p>
        <p className="spec-power">{tx(locale, model.power)}</p>
        <p className="spec-price">{formatGBP(price, locale)}</p>
        <p className="mono spec-pt">{powertrainLabel(locale, model.powertrain)}</p>
        {mode === "home" ? (
          <Link className="text-link" href={`/${locale}/models/${model.slug}`}>
            {t(locale, "viewModel")}
          </Link>
        ) : (
          <Link className="text-link" href={`/${locale}/models`}>
            {t(locale, "backLineup")}
          </Link>
        )}
      </aside>

      <div className="stage-bottom">
        {mode === "home" && (
          <div className="manifesto">
            <p className="mono kicker">{t(locale, "heroKicker")}</p>
            <h1>
              <span>{t(locale, "heroA")}</span>
              <span>
                {t(locale, "heroC")} <em>{t(locale, "heroB")}</em>
              </span>
            </h1>
            <p className="deck">{t(locale, "heroDeck")}</p>
          </div>
        )}

        {mode === "model" && (
          <div className="manifesto is-model">
            <p className="mono kicker">
              {model.brand} · {tx(locale, model.segment)}
            </p>
            <h1>
              {model.name}
              {colour && view === "exterior" && (
                <>
                  {" "}
                  <em>{colour.name.split(" ")[0]}</em>
                </>
              )}
            </h1>
            <p className="deck">{tx(locale, model.lede)}</p>
          </div>
        )}

        <div className="dock">
          <div className="dock-meta mono">
            {canSpin ? (
              <span>
                {t(locale, "dragSpin")} · {String(shownFrame).padStart(2, "0")} / 24
              </span>
            ) : (
              <span>{cutout ? t(locale, "dragPlate") : t(locale, "dragPlate")}</span>
            )}
            {model.colours.length === 0 && <span className="dock-note">{t(locale, "noPaint")}</span>}
          </div>

          <div className="dock-row">
            {model.interiors.length > 0 && (
              <div className="seg" role="tablist" aria-label={t(locale, "exterior")}>
                <button type="button" className={view === "exterior" ? "is-on" : ""} onClick={() => patchConfig({ slug: model.slug, view: "exterior" })}>
                  {t(locale, "exterior")}
                </button>
                <button type="button" className={view === "interior" ? "is-on" : ""} onClick={() => patchConfig({ slug: model.slug, view: "interior", interiorId: interior?.id ?? null })}>
                  {t(locale, "interior")}
                </button>
              </div>
            )}

            {view === "exterior" && model.colours.length > 0 && (
              <div className="swatches" role="listbox" aria-label={t(locale, "paint")}>
                {model.colours.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={item.id === colour?.id}
                    aria-label={item.name}
                    className={item.id === colour?.id ? "swatch is-on" : "swatch"}
                    style={{ "--sw": item.hex } as React.CSSProperties}
                    onClick={() => chooseColour(item.id)}
                  />
                ))}
                {colour && <span className="swatch-name">{colour.name}</span>}
              </div>
            )}

            {view === "interior" && interiors.length > 0 && (
              <div className="swatches" role="listbox" aria-label={t(locale, "cabin")}>
                {interiors.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={item.id === interior?.id}
                    aria-label={item.name}
                    className={item.id === interior?.id ? "swatch is-on" : "swatch"}
                    style={{ "--sw": item.hex } as React.CSSProperties}
                    onClick={() => chooseInterior(item.id)}
                  />
                ))}
                {interior && <span className="swatch-name">{interior.name}</span>}
              </div>
            )}

            {model.variants.length > 1 && (
              <div className="seg">
                {model.variants.map((item) => (
                  <button key={item.id} type="button" className={item.id === variant?.id ? "is-on" : ""} onClick={() => chooseVariant(item.id)}>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="dock-actions">
            {mode === "model" && model.hotspots.length > 0 && view === "exterior" && (
              <button type="button" className="ghost" onClick={() => setExplore((value) => !value)}>
                {explore ? t(locale, "hideExplore") : t(locale, "explore")}
              </button>
            )}
            <button type="button" className="ghost" onClick={share}>
              {copied ? t(locale, "copied") : t(locale, "share")}
            </button>
            <button
              type="button"
              className={compare.includes(model.slug) ? "ghost is-on" : "ghost"}
              onClick={() => toggleCompare(model.slug)}
            >
              {compare.includes(model.slug) ? t(locale, "compared") : t(locale, "addCompare")}
            </button>
            <button type="button" className="solid magnet" onClick={() => setInquiryOpen(true)}>
              {t(locale, "bookThis")}
            </button>
          </div>
          {explore && <p className="mono dock-note">{t(locale, "hotspots")}</p>}
        </div>
      </div>
    </section>
  );
}
