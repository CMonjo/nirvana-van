import { pageMetadata } from '@/utils/pageMetadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, 'configurator', '/configurator');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
