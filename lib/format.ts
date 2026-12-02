import type { Locale, Model, Powertrain } from "./types";

export const SHOWROOM = {
  phone: "+905488611591",
  phoneLabel: "+90 548 861 15 91",
  whatsapp: "905488611591",
  email: "mahmut@sibaltd.com",
  address: {
    en: "Karaoğlanoğlu Cd. No.285, Girne",
    tr: "Karaoğlanoğlu Cd. No.285, Girne",
  },
  addressFull: {
    en: "Karaoğlanoğlu Caddesi No.285, Karaoğlanoğlu — Girne, North Cyprus",
    tr: "Karaoğlanoğlu Caddesi No.285, Karaoğlanoğlu — Girne / KKTC",
  },
  instagram: "https://instagram.com/sibaemotion",
  facebook: "https://facebook.com/sibaemotion",
  maps: "https://maps.google.com/?q=Karao%C4%9Flano%C4%9Flu+Caddesi+No.285+Girne",
} as const;

export function cdn(path: string): string {
  return `/cdn/${path.replace(/^\//, "")}`;
}

export function originAsset(path: string): string {
  return `https://sibaemotion.com/${path.replace(/^\//, "")}`;
}

export function spinSrc(dir: string, frame: number): string {
  const n = frameIndex(frame);
  return cdn(`storage/models/geely-ex5/spin/${dir}/${n}.webp`);
}

export function frameIndex(frame: number): number {
  const n = Math.round(frame);
  return ((((n - 1) % 24) + 24) % 24) + 1;
}

export function formatGBP(value: number, locale: Locale): string {
  const tag = locale === "tr" ? "tr-TR" : "en-GB";
  return new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, locale: Locale, digits = 0): string {
  const tag = locale === "tr" ? "tr-TR" : "en-GB";
  return new Intl.NumberFormat(tag, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function activePrice(model: Model, variantId: string | null): number {
  const variant = model.variants.find((item) => item.id === variantId);
  return variant?.price ?? model.price;
}

export function powertrainRank(id: Powertrain): number {
  if (id === "ev") return 0;
  if (id === "reev") return 1;
  return 2;
}

export function whatsappHref(text: string): string {
  return `https://wa.me/${SHOWROOM.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoHref(subject: string, body: string): string {
  return `mailto:${SHOWROOM.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
