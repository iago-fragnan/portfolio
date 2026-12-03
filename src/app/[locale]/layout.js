import { notFound } from "next/navigation";
import { format, getDictionary, hasLocale, locales } from "../../lib/i18n";
import { getProfile } from "../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};

  const { meta } = getDictionary(locale);
  const { name, role } = getProfile(locale);

  return {
    title: format(meta.title, { name }),
    description: format(meta.description, { name, role }),
    alternates: {
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}`])),
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return children;
}
