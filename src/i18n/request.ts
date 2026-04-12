import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";

const locales = ["ua", "en", "ru"];

export default getRequestConfig(async ({ requestLocale }) => {
  // У нових версіях читаємо мову як Promise через requestLocale
  const locale = await requestLocale;

  // Якщо мови немає в списку — видаємо 404
  if (!locale || !locales.includes(locale as any)) {
    notFound();
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
