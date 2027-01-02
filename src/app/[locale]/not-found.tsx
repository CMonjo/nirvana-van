import Header from '@/components/navigation/header';
import Footer from '@/components/navigation/footer';
import Section from '@/components/atoms/section';
import Container from '@/components/atoms/container';
import Typography from '@/components/atoms/typography';
import SectionTitle from '@/components/sections/title';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('pages.notFound');
  const tNav = useTranslations('navigation');

  const links = [
    { href: '/teardrop', label: tNav('teardrop') },
    { href: '/bike-camper', label: tNav('bike-camper') },
    { href: '/contact', label: tNav('contact') },
  ];

  return (
    <div className='flex min-h-screen flex-col bg-white'>
      <Header fixedMenu />
      <main className='flex flex-1 items-center'>
        <Section className='bg-white'>
          <Container className='flex-col'>
            <SectionTitle as='h1' title={t('title')} />
            <Typography className='text-center'>{t('description')}</Typography>
            <Link
              href='/'
              className='mt-4 rounded-full bg-orange px-6 py-3 font-acorn text-base font-medium text-dark transition-all duration-300 hover:opacity-90'
            >
              {t('home')}
            </Link>
            <nav className='mt-2 flex flex-wrap justify-center gap-4'>
              {links.map((link) => (
                <Link key={link.href} href={link.href} className='underline'>
                  {link.label}
                </Link>
              ))}
            </nav>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
