import React from 'react';
import Image from 'next/image';
import Navigation from './navigation';
import Typography from '../atoms/typography';
import SocialLinks from '../utils/socialLinks';
import LinkWrapper from '../utils/LinkWrapper';
import LocaleSwitcher from './localeSwitcher';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('navigation');

  return (
    <footer
      className={`flex w-full flex-col items-center justify-center bg-dark  text-white`}
    >
      <div className='flex w-full justify-center bg-dark-lighter px-6 py-5 md:py-8'>
        <div className='flex w-full max-w-7xl flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8'>
          <LinkWrapper href='/'>
            <Image
              src='/logo_full_white.png'
              alt='Nirvana Van logo'
              className='mb-3 w-16 md:mb-0 md:w-28'
              width={150}
              height={150}
            />
          </LinkWrapper>
          <Navigation color='white' nav='footer' compact />
          <Typography
            variant='caption'
            className='mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:mt-0 md:flex-col md:items-end md:gap-1 md:justify-self-end'
          >
            <span>Lyon</span>
            <a href='mailto:contact@nirvana-van.com'>contact@nirvana-van.com</a>
            <a href='tel:+33664049695'>+33 6 64 04 96 95</a>
          </Typography>
        </div>
      </div>
      <div className='relative flex w-full flex-col-reverse items-center justify-between px-6 py-3 md:flex-row md:py-4'>
        <Typography variant='caption' className='mt-1 opacity-60 md:hidden'>
          {`Nirvana Van © 2022 - ${Math.max(2027, new Date().getFullYear())}`}
        </Typography>
        <div className='absolute left-1/2 hidden -translate-x-1/2 transform md:flex'>
          <Typography variant='caption'>{`Nirvana Van © 2022 - ${Math.max(2027, new Date().getFullYear())}`}</Typography>
        </div>
        <div className='mt-3 flex gap-4 md:mt-0'>
          <LinkWrapper
            href='/legals/mentions_legales.pdf'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Typography variant='caption'>{t('legalNotice')}</Typography>
          </LinkWrapper>
          <LinkWrapper
            href='/legals/cgv.pdf'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Typography variant='caption'>{t('cgv')}</Typography>
          </LinkWrapper>
          <LinkWrapper
            href='/legals/confidentialité.pdf'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Typography variant='caption'>{t('policy')}</Typography>
          </LinkWrapper>
        </div>
        <div className='flex items-center gap-6 md:gap-4'>
          <LocaleSwitcher color='white' size='small' />
          <SocialLinks className='text-white' />
        </div>
      </div>
    </footer>
  );
}
