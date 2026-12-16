import { pageLocale } from "@/i18n/pageLocale";
import { getTranslations } from "next-intl/server";
import NoticiasClient from "./NoticiasClient";
import { i18nAlternates } from "@/utils/i18nAlternates";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "news" });

  return {
    title: t("pageTitle"),
    description: t("pageDescription"),
    openGraph: {
      title: t("pageTitle"),
      description: t("pageDescription"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("pageTitle"),
      description: t("pageDescription"),
    },
    alternates: i18nAlternates("/noticias", locale),
  };
}

export default async function NoticiasPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return <NoticiasClient />;
}
