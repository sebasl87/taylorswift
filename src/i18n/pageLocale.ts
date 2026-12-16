import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "./routing";

/**
 * Saca el locale del segmento `[locale]` de la URL y lo registra para
 * next-intl. Reemplaza al middleware: sin él, `getLocale()` no tiene de
 * dónde leer el idioma, así que cada page y cada `generateMetadata` llama
 * a esto antes de usar traducciones.
 */
export async function pageLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  const resolved = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
  setRequestLocale(resolved);
  return resolved;
}
