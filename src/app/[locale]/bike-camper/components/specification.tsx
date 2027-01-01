'use client';
import React from 'react';
import Section from '@/components/atoms/section';
import Container from '@/components/atoms/container';
import Typography from '@/components/atoms/typography';
import SectionTitle from '@/components/sections/title';
import { useLocale, useTranslations } from 'next-intl';

// Les valeurs viennent des fiches des deux modèles (messages/*.json), les
// mêmes que sur les cartes « Découvrez nos modèles ».
export default function Specification() {
  const t = useTranslations('pages.bike-camper.productSpecification');
  const tSpec = useTranslations('products.specifications');
  const tModel = useTranslations('products.bike-camper.models');

  // Espace avant les deux-points en français seulement
  const colon = useLocale() === 'fr' ? '\u00a0:' : ':';

  const label = (title: string, value: string) => (
    <Typography variant='body2' className='text-center'>
      {title}
      {colon} <span className='whitespace-nowrap font-medium'>{value}</span>
    </Typography>
  );

  const badges = [
    label(tSpec('mattress'), tModel('classic.specifications.mattress')),
    ...['classic', 'premium'].map((model) =>
      label(
        `${tSpec('unladenWeight')} ${tModel(`${model}.name`)}`,
        tModel(`${model}.specifications.unladenWeight`)
      )
    ),
  ];

  return (
    <Section className='bg-white'>
      <Container className='flex-col'>
        <SectionTitle title={t('title')} />
        <div className='flex w-full flex-col items-center gap-6 rounded-3xl bg-grey px-4 py-6 md:px-8 md:py-8'>
          <figure className='w-full max-w-3xl'>
            <img
              src='/bike-camper/spec.svg'
              alt=''
              width={870}
              height={535}
              className='h-auto w-full'
            />
            <figcaption className='mt-1'>
              {label(
                tSpec('externalDimensions'),
                tModel('classic.specifications.externalDimensions')
              )}
            </figcaption>
          </figure>

          <div className='flex w-full flex-col items-center justify-center gap-2 md:flex-row md:gap-4'>
            {badges.map((badge, index) => (
              <div key={index} className='rounded-full bg-white px-4 py-2'>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
