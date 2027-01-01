import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

const ogLocales: Record<string, string> = {
  fr: 'fr_FR',
  en: 'en_GB',
  de: 'de_DE',
  nl: 'nl_NL',
};

export async function pageMetadata(
  locale: string,
  page: 'home' | 'teardrop' | 'bikeCamper' | 'configurator' | 'contact',
  path: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' });
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const url = `/${locale}${path}`;
  const image = { url: '/og.jpg', width: 1200, height: 630, alt: 'Nirvana Van' };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        'x-default': `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Nirvana Van',
      locale: ogLocales[locale],
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
