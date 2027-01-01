import { pageMetadata } from '@/utils/pageMetadata';

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return pageMetadata(locale, 'configurator', '/configurator');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
