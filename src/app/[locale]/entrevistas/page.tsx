import { pageLocale } from "@/i18n/pageLocale";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import InterviewsListPage from "@/components/InterviewsListPage";
import { i18nAlternates } from "@/utils/i18nAlternates";
import { absoluteUrl } from "@/utils/absoluteUrl";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "interviews" });
  return {
    title: `${t("listTitle")} | Taylor Swift`,
    description: t("listDescription"),
    keywords: "Taylor Swift, entrevistas, interviews, pop, country, The Eras Tour, declaraciones, statements, conversaciones, conversations",
    openGraph: {
        title: `${t("listTitle")} | Taylor Swift`,
        description: t("listDescription"),
        url: absoluteUrl("/entrevistas", locale),
        type: "website",
        images: ["/images/entrevistas/og-interviews.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: `${t("listTitle")} | Taylor Swift`,
        description: t("listDescription"),
        images: ["/images/entrevistas/og-interviews.jpg"],
    },
    alternates: i18nAlternates("/entrevistas", locale),
  };
}

export default async function InterviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return <InterviewsListPage />;
}
