import { pageLocale } from "@/i18n/pageLocale";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PrivacidadPageContent from "./PrivacidadPageContent";
import { i18nAlternates } from "@/utils/i18nAlternates";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "privacy" });

  const title = t("title");

  return {
    title,
    robots: {
      index: false,
      follow: false,
    },
    alternates: i18nAlternates("/privacidad", locale),
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return <PrivacidadPageContent />;
}