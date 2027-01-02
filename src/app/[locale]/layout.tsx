import type { Metadata } from 'next';
import Script from 'next/script';
import { acorn, kobe11 } from '../../fonts';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import '../../globals.scss';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google';

// Company details read by search engines
const organization = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Nirvana Van',
  url: 'https://nirvana-van.com',
  image: 'https://nirvana-van.com/og.jpg',
  email: 'contact@nirvana-van.com',
  telephone: '+33664049695',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '370 Boulevard de Balmont',
    postalCode: '69009',
    addressLocality: 'Lyon',
    addressCountry: 'FR',
  },
  sameAs: [
    'https://www.youtube.com/@nirvanavan',
    'https://www.facebook.com/people/Nirvana-van/100087201987137/',
    'https://www.instagram.com/nirvanavan_/',
  ],
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${kobe11.variable} ${acorn.variable} font-kobe11 antialiased`}
      >
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <NextIntlClientProvider messages={messages}>
          <AppRouterCacheProvider>
            {children}
            <Analytics />
            <SpeedInsights />
          </AppRouterCacheProvider>
        </NextIntlClientProvider>
        {/* AutoHub trade-in widget. Universal script — no per-dealer config;
            leads are matched to the dealer by page domain. Must load at the top
            document level (not in an iframe) since it renders a full-page modal.
            next/script with afterInteractive injects it into the body. */}
        <Script src='https://www.autohub.io/widget-bundle.js' />
      </body>
      <GoogleTagManager gtmId='GTM-MNNRXJVX' />
      <GoogleAnalytics gaId='G-DJHX6GBB5L' />
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL('https://nirvana-van.com'),
  title: 'Nirvana Van',
  authors: [{ name: 'Camille MONJO', url: 'https://cmonjo.com/' }],
};
