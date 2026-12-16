import { pageLocale } from "@/i18n/pageLocale";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ContactoPageContent from "./ContactoPageContent";
import { i18nAlternates } from "@/utils/i18nAlternates";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = await getTranslations({ locale, namespace: "contact" });

  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
    alternates: i18nAlternates("/contacto", locale),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  await pageLocale(params);
  return <ContactoPageContent />;
}