import { pageLocale } from "@/i18n/pageLocale";
import { getTranslations } from "next-intl/server";
import ShowsListPage from "@/components/ShowsListPage";
import ContainerGradientNoPadding from "@/components/atoms/ContainerGradientNoPadding";
import { i18nAlternates } from "@/utils/i18nAlternates";
import { absoluteUrl } from "@/utils/absoluteUrl";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "shows" });
  const title = `${t("listTitle")} | Taylor Swift`;
  const description = t("listDescription");
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: absoluteUrl("/shows", locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: i18nAlternates("/shows", locale),
  };
}

export default async function ShowsPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return (
    <ContainerGradientNoPadding>
      <ShowsListPage />
    </ContainerGradientNoPadding>
  );
}
