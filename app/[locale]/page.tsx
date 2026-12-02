import { Suspense } from "react";
import { Calculator } from "@/components/calculator";
import { ShowroomBand } from "@/components/editorial";
import { Lineup } from "@/components/lineup";
import { Stage } from "@/components/stage";
import { isLiveLocale, t } from "@/lib/i18n";
import { spinSrc } from "@/lib/format";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  const title = lang === "tr" ? "Elektrik, en sessiz." : "Electric, at its quietest.";
  return {
    title,
    description: t(lang, "heroDeck"),
    openGraph: { title, description: t(lang, "heroDeck") },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return (
    <>
      <link rel="preload" as="image" href={spinSrc("white", 4)} />
      <Suspense fallback={null}>
        <Stage mode="home" />
      </Suspense>
      <Lineup />
      <Calculator variant="compact" />
      <ShowroomBand locale={lang} />
    </>
  );
}
