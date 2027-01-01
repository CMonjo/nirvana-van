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
      <div className='flex w-full justify-center bg-dark-lighter px-6 py-8'>
        <div className='flex w-full max-w-7xl flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8'>
          <LinkWrapper href='/'>
            <Image
              src='/logo_full_white.png'
              alt='Nirvana Van logo'
              className='mb-2 md:mb-0 md:w-28'
              width={150}
              height={150}
            />
          </LinkWrapper>
          <Typography
            variant='caption'
            className='mb-8 md:hidden'
          >{`Nirvana Van © 2022 - ${Math.max(2027, new Date().getFullYear())}`}</Typography>
          <Navigation color='white' nav='footer' />
          <Typography
            variant='caption'
            className='mt-8 md:mt-0 md:flex md:flex-col md:items-end md:gap-1 md:justify-self-end'
          >
            <span>Lyon</span>
            <span className='md:hidden'> - </span>
            <a href='mailto:contact@nirvana-van.com'>contact@nirvana-van.com</a>
            <span className='md:hidden'> - </span>
            <a href='tel:+33664049695'>+33 6 64 04 96 95</a>
          </Typography>
        </div>
      </div>
      <div className='relative flex w-full flex-col-reverse items-center justify-between px-6 py-4 md:flex-row'>
        <div className='absolute left-1/2 hidden -translate-x-1/2 transform md:flex'>
          <Typography variant='caption'>{`Nirvana Van © 2022 - ${Math.max(2027, new Date().getFullYear())}`}</Typography>
        </div>
        <div className='mt-4 flex gap-4 md:mt-0'>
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
        <div className='flex flex-col gap-4 md:flex-row'>
          <LocaleSwitcher color='white' size='small' />
          <SocialLinks className='text-white' />
        </div>
      </div>
    </footer>
  );
}
