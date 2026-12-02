import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Chapters, Gallery } from "@/components/editorial";
import { SpecLive } from "@/components/spec-live";
import { Stage } from "@/components/stage";
import { getModel, models } from "@/lib/catalog";
import { originAsset } from "@/lib/format";
import { isLiveLocale, LIVE_LOCALES, tx } from "@/lib/i18n";

export function generateStaticParams() {
  return LIVE_LOCALES.flatMap((locale) => models.map((model) => ({ locale, slug: model.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const model = getModel(slug);
  const lang = isLiveLocale(locale) ? locale : "en";
  if (!model) return {};
  const title = `${model.brand} ${model.name}`;
  const description = tx(lang, model.lede);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: originAsset(model.hero), alt: title }],
    },
    alternates: {
      languages: {
        en: `/en/models/${slug}`,
        tr: `/tr/models/${slug}`,
      },
    },
  };
}

export default async function ModelPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLiveLocale(locale)) notFound();
  const model = getModel(slug);
  if (!model) notFound();

  return (
    <>
      <link rel="preload" as="image" href={originAsset(model.hero)} />
      <Suspense fallback={null}>
        <Stage mode="model" slug={slug} />
      </Suspense>
      <SpecLive slug={slug} />
      <Chapters model={model} locale={locale} />
      <Gallery model={model} locale={locale} />
    </>
  );
}
