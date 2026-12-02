import type { Metadata } from "next";
import { Lineup } from "@/components/lineup";
import { isLiveLocale, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return {
    title: t(lang, "navLineup"),
    description: t(lang, "lineupDeck"),
  };
}

export default function ModelsPage() {
  return <Lineup />;
}
