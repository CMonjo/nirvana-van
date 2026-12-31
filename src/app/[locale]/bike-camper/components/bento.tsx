'use client';
import React from 'react';
import Container from '../../../../components/atoms/container';
import Section from '../../../../components/atoms/section';
import { BentoImage, BentoItem } from '@/components/utils/bento';
import { motion } from 'framer-motion';
import SectionTitle from '../../../../components/sections/title';
import { useTranslations } from 'next-intl';

export default function Bento() {
  const t = useTranslations('pages.bike-camper.bento');

  const items = [
    {
      image: '/bike-camper/bento/monocoque.jpg',
      title: t('monocoque'),
    },
    {
      image: '/bike-camper/bento/caravane_jaune.jpg',
      title: t('bikeCamper'),
    },
    {
      image: '/bike-camper/bento/fenetre.jpg',
      title: t('openings'),
    },
    {
      image: '/bike-camper/bento/moustiquaire.jpg',
      title: t('mosquitoNet'),
    },
    {
      image: '/bike-camper/bento/bequilles.jpg',
      title: t('crutches'),
    },
    {
      image: '/bike-camper/bento/attelage_weber.jpg',
      title: t('hitch'),
    },
  ];

  return (
    <Section className='bg-white'>
      <Container className='flex-col'>
        <SectionTitle title={t('title')} />
        <motion.div
          initial='initial'
          animate='animate'
          transition={{
            staggerChildren: 0.05,
          }}
          className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
        >
          {items.map((item) => (
            <BentoItem key={item.image} className='aspect-[3/4]'>
              <BentoImage url={item.image} text={item.title} />
            </BentoItem>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
