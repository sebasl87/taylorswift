import { pageLocale } from "@/i18n/pageLocale";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import BootlegsListPage from '@/components/BootlegsListPage';
import { i18nAlternates } from "@/utils/i18nAlternates";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "bootlegs" });
  return {
    title: `${t("listTitle")} | Taylor Swift`,
    description: t("listDescription"),
    openGraph: {
      title: `${t("listTitle")} | Taylor Swift`,
      description: t("listDescription"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${t("listTitle")} | Taylor Swift`,
      description: t("listDescription"),
    },
    alternates: i18nAlternates("/bootlegs", locale),
  };
}

export default async function BootlegsPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return <BootlegsListPage />;
}
