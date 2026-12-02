import { getModel } from "./catalog";
import type { Interior, Model } from "./types";

export type View = "exterior" | "interior";

export type ConfigState = {
  slug: string;
  colourId: string | null;
  interiorId: string | null;
  variantId: string | null;
  view: View;
};

export function allowedInteriors(model: Model, colourId: string | null): Interior[] {
  return model.interiors.filter((item) => !item.onlyColourId || item.onlyColourId === colourId);
}

export function defaultsFor(slug: string): ConfigState {
  const model = getModel(slug);
  if (!model) {
    return { slug, colourId: null, interiorId: null, variantId: null, view: "exterior" };
  }
  const colour = model.colours[0] ?? null;
  const variant = model.variants[0] ?? null;
  const interiors = allowedInteriors(model, colour?.id ?? null);
  const paired = interiors.find((item) => item.variantId && item.variantId === variant?.id);
  return {
    slug,
    colourId: colour?.id ?? null,
    interiorId: (paired ?? interiors[0])?.id ?? null,
    variantId: variant?.id ?? null,
    view: "exterior",
  };
}

export function activeSpecs(model: Model, variantId: string | null) {
  const variant = model.variants.find((item) => item.id === variantId);
  if (variant?.specs && variant.specs.length > 0) return variant.specs;
  return model.specs;
}
