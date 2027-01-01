'use client';
import React from 'react';
import Section from '../../../components/atoms/section';
import Container from '../../../components/atoms/container';
import Typography from '../../../components/atoms/typography';
import Image from 'next/image';
import SocialLinks from '../../../components/utils/socialLinks';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Transition from '@/components/atoms/transition';
import SectionTitle from '@/components/sections/title';

// Deux rangées, qu’on fait défiler sur le côté
const rows = [
  [
    '/home/social/14.jpg',
    '/home/social/15.jpg',
    '/home/social/16.jpg',
    '/home/social/17.jpg',
    '/home/social/18.jpg',
    '/home/social/19.jpg',
    '/home/social/20.jpg',
    '/home/social/21.jpg',
    '/home/social/1.JPG',
    '/home/social/2.jpeg',
    '/home/social/3.jpeg',
    '/home/social/4.png',
    '/home/social/5.jpeg',
    '/home/social/6.jpeg',
  ],
  [
    '/home/social/22.jpg',
    '/home/social/23.jpg',
    '/home/social/24.jpg',
    '/home/social/25.jpg',
    '/home/social/26.jpg',
    '/home/social/27.jpg',
    '/home/social/28.jpg',
    '/home/social/7.JPG',
    '/home/social/8.JPG',
    '/home/social/9.JPG',
    '/home/social/10.JPG',
    '/home/social/11.JPG',
    '/home/social/12.JPG',
    '/home/social/13.jpeg',
  ],
];

export default function Socials() {
  const t = useTranslations('pages.home.socials');

  return (
    <div className='flex w-full flex-col items-center bg-white pb-16'>
      <Section className='overflow-hidden'>
        <Container className='mb-0 flex-col' noGap>
          <div className='flex w-full justify-center md:justify-start'>
            <Typography variant='caption' className='text-orange'>
              #nirvanavan
            </Typography>
          </div>
          <div className='flex w-full flex-col items-center justify-between md:flex-row'>
            <SectionTitle title={t('title')} />
            <SocialLinks />
          </div>
        </Container>
      </Section>

      {rows.map((images, row) => (
        <div
          key={row}
          className={`w-full overflow-x-auto [scrollbar-width:none] ${
            row ? 'mt-4 md:mt-8' : ''
          }`}
        >
          <div
            className={`flex w-max gap-4 pr-2 md:gap-8 ${
              row ? 'pl-14 md:pl-28' : 'pl-2'
            }`}
          >
            {images.map((image, index) => (
              <motion.div
                key={image}
                className='relative h-40 w-28 flex-shrink-0 md:h-80 md:w-56'
              >
                <Image
                  className='rounded-3xl object-cover'
                  fill
                  sizes='(min-width: 768px) 224px, 112px'
                  alt={`Nirvana Van, photo ${row * 14 + index + 1}`}
                  src={image}
                />
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* <div className='mt-4 w-full overflow-hidden pl-2 md:hidden'>
        <div className='-ml-20 flex gap-4'>
          {images.reverse().map((image, index) => (
            <motion.div
              key={index}
              className='relative h-40 w-28 flex-shrink-0'
              whileHover={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Image
                className='rounded-3xl object-cover'
                fill
                sizes='(min-width: 768px) 224px, 112px'
                alt={`social-image-${index + 1}`}
                src={image}
              />
            </motion.div>
          ))}
        </div>
      </div> */}
    </div>
  );
}
