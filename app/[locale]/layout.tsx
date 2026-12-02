import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareDrawer } from "@/components/compare-drawer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InquiryDrawer } from "@/components/inquiry-drawer";
import { Providers } from "@/components/providers";
import { isLiveLocale, LIVE_LOCALES, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return LIVE_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return {
    description: t(lang, "heroDeck"),
    alternates: {
      languages: { en: "/en", tr: "/tr" },
    },
  };
}

function Lang({ locale }: { locale: Locale }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.lang=${JSON.stringify(locale)}`,
      }}
    />
  );
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLiveLocale(locale)) notFound();

  return (
    <Providers locale={locale}>
      <Lang locale={locale} />
      <Header />
      <main id="content">{children}</main>
      <Footer />
      <CompareDrawer />
      <InquiryDrawer />
    </Providers>
  );
}
