export const LIVE_LOCALES = ["en", "tr"] as const;
export const ALL_LOCALES = ["en", "tr", "ru", "de", "el"] as const;

export type LiveLocale = (typeof LIVE_LOCALES)[number];
export type Locale = (typeof ALL_LOCALES)[number];

export type L10n = { en: string; tr: string };

export type Powertrain = "ev" | "reev" | "diesel";

export type Colour = {
  id: string;
  name: string;
  hex: string;
  /** Still photograph. Empty when the colour exists only as a spin sequence. */
  image: string;
  spinDir?: string;
  cutout: boolean;
};

export type Interior = {
  id: string;
  name: string;
  hex: string;
  image: string;
  /** Hide unless this exterior colour is selected. */
  onlyColourId?: string;
  /** Selecting this cabin selects the matching trim, and the reverse. */
  variantId?: string;
};

export type Spec = {
  k: L10n;
  v: L10n;
};

export type Variant = {
  id: string;
  label: string;
  price: number;
  specs?: Spec[];
};

export type Chapter = {
  eyebrow: L10n;
  title: L10n;
  text: L10n;
  items: L10n[];
  image: string;
};

export type Hotspot = {
  id: string;
  x: number;
  y: number;
  title: L10n;
  text: L10n;
};

export type FrameKind = "suv" | "wide" | "plate";

export type Model = {
  slug: string;
  brand: string;
  name: string;
  commercial: boolean;
  segment: L10n;
  powertrain: Powertrain;
  price: number;
  variants: Variant[];
  rangeLabel: L10n;
  /** Kilometres used for sorting. Null when the model is not ranged as an EV. */
  rangeKm: number | null;
  rangeCycle: "WLTP" | "NEDC" | "CLTC" | "combined" | "maker" | null;
  rangeAlt?: { km: number; cycle: "CLTC" | "NEDC" | "combined" };
  power: L10n;
  /** Seconds, already a display string without unit, or null when unpublished. */
  accel: string | null;
  seats: number;
  payload: string | null;
  cargo: string | null;
  /** Consumption for the calculator. Null when it would be an invention. */
  kwhPer100: number | null;
  kwhBasis: "wltp" | "nedc" | "stated" | null;
  warrantyVehicle: L10n;
  warrantyBattery: L10n;
  tagline: L10n;
  lede: L10n;
  hero: string;
  spin: { frames: number } | null;
  frame: FrameKind;
  width: number;
  height: number;
  colours: Colour[];
  interiors: Interior[];
  specs: Spec[];
  chapters: Chapter[];
  hotspots: Hotspot[];
  gallery: string[];
};

export type Brand = {
  id: string;
  name: string;
  models: string[];
};
