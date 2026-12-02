import type { Metadata } from "next";
import { Calculator } from "@/components/calculator";
import { isLiveLocale, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return { title: t(lang, "navRange"), description: t(lang, "rangeDeck") };
}

export default function RangePage() {
  return <Calculator variant="full" />;
}
