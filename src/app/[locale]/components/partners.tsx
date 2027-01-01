import Container from '@/components/atoms/container';
import Image from 'next/image';
import Section from '@/components/atoms/section';
import LinkWrapper from '@/components/utils/LinkWrapper';
import Typography from '@/components/atoms/typography';
import { useTranslations } from 'next-intl';
import Tooltip from '@/components/atoms/tooltip';

const partners = [
  {
    name: 'TF1',
    logo: '/partners/tf1.jpg',
    link: 'https://www.tf1info.fr/conso/on-peut-s-allonger-completement-a-l-interieur-meme-si-elle-parait-petite-desormais-les-cyclistes-aussi-voyagent-en-caravane-2456934.html',
    width: 109,
    height: 40,
  },
  {
    name: 'M6',
    logo: '/partners/m6.png',
    link: 'https://www.m6.fr/66-minutes-p_825/emission-1-c_13137480',
    width: 74,
    height: 74,
  },
  {
    name: 'VanLife Magazine',
    logo: '/partners/vanlife_magazine.jpg',
    link: 'https://www.vanlifemag.fr/presentationessais/nirvana-van-la-teardrop-et-la-caravane-velo-dun-jeune-artisan-de-montpellier/75421',
    width: 120,
  },
  {
    name: 'France Bleu Hérault',
    logo: '/partners/france_bleu.png',
    link: 'https://www.francebleu.fr/emissions/l-eco-d-ici/video-deux-montpellierains-reinventent-le-cyclotourisme-avec-une-mini-caravane-pour-velo-6509141',
    width: 160,
  },
  {
    name: 'NeoZone',
    logo: '/partners/neozone_wide.jpg',
    link: 'https://www.neozone.org/lifestyle/nirvana-van-devoile-une-mini-caravane-teardrop-de-seulement-67-kg-tractable-a-velo/',
    width: 120,
    height: 50,
  },
  {
    name: 'VanLife Expo',
    logo: '/partners/vanlife_expo.png',
    link: 'https://vanlife-expo.com/',
    width: 120,
  },
  {
    name: 'Hinterher',
    logo: '/partners/hinterher.png',
    link: 'https://www.hinterher.com/kundengalerie/fahrradwohnwagen',
    width: 100,
  },
  {
    name: 'Camper Van Week End',
    logo: '/partners/camper_van_weekend.png',
    link: 'https://www.camper-van-week-end.fr/',
    width: 120,
  },
  {
    name: 'Novo19',
    logo: '/partners/novo.png',
    link: 'https://novo19.ouest-france.fr/player/on-a-de-l-info-emission-du-12-11-25',
    width: 100,
    height: 40,
  },
  {
    name: 'Gazette de Montpellier',
    logo: '/partners/gazette.png',
    link: 'https://www.lagazettedemontpellier.fr/economie/2025-10-24-raphael-dakiche-il-cree-une-caravane-pour-velo/',
    width: 120,
  },
  {
    name: 'CoCreate',
    logo: '/partners/co_create.png',
    link: 'https://www.youtube.com/live/UO4hxzU6Di4?si=B62NBsSZy7HDG1eO&t=16409',
    width: 100,
  },
  {
    name: 'RTL',
    logo: '/partners/rtl.png',
    link: 'https://www.rtl.fr/',
    width: 120,
  },
];

function Partners() {
  const tPage = useTranslations('pages.home.partners');

  return (
    <Section className='bg-white'>
      <Container className='flex flex-col items-center justify-center py-6 xl:py-6'>
        <Typography className='text-center text-dark-lighter' variant='caption'>
          {tPage('title')}
        </Typography>
        {/* Phones: one scrolling line. The list is repeated so the loop has no gap */}
        <div className='partners-marquee w-screen overflow-hidden pt-4 md:hidden'>
          <div className='partners-track flex w-max items-center'>
            {[...partners, ...partners].map((partner, index) => {
              const isCopy = index >= partners.length;
              return (
                <a
                  key={`${partner.name}-${index}`}
                  href={partner.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-hidden={isCopy}
                  tabIndex={isCopy ? -1 : undefined}
                  className={`shrink-0 pr-8 ${isCopy ? 'partners-copy' : ''}`}
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={partner.width}
                    height={partner.height || 60}
                    loading='eager'
                    className='h-10 w-auto max-w-none object-contain'
                  />
                </a>
              );
            })}
          </div>
        </div>
        <div className='hidden grid-cols-3 md:grid place-items-center gap-x-6 gap-y-6 pt-4 md:grid-cols-4 md:gap-x-16 md:gap-y-8 lg:grid-cols-6'>
          {partners.map((partner) => (
            <LinkWrapper key={partner.name} href={partner.link} target='_blank'>
              <Tooltip content={partner.name} position='top'>
                <div className='relative transition-all duration-300 hover:opacity-100'>
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={partner.width}
                    height={partner.height || 60}
                    className='h-10 w-auto object-contain'
                  />
                </div>
              </Tooltip>
            </LinkWrapper>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default Partners;
