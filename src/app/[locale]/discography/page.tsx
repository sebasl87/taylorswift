import { pageLocale } from "@/i18n/pageLocale";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import DiscographyClient from "./DiscographyClient";
import discographyData from "@/constants/discography.json";
import { Album } from "@/types/album";
import { i18nAlternates } from "@/utils/i18nAlternates";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "discography" });
  return {
    title: `${t("title")} | Taylor Swift`,
    description: t("description"),
    openGraph: {
      title: `${t("title")} | Taylor Swift`,
      description: t("description"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${t("title")} | Taylor Swift`,
      description: t("description"),
    },
    alternates: i18nAlternates("/discography", locale),
  };
}

export default async function DiscographyPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  const studioAlbums = discographyData as unknown as Album[];
  return <DiscographyClient albums={studioAlbums} />;
}
