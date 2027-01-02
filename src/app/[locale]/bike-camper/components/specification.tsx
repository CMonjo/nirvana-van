'use client';
import React from 'react';
import Section from '@/components/atoms/section';
import Container from '@/components/atoms/container';
import Typography from '@/components/atoms/typography';
import SectionTitle from '@/components/sections/title';
import { useLocale, useTranslations } from 'next-intl';

// Les dimensions viennent de la fiche du modèle (messages/*.json)
export default function Specification() {
  const t = useTranslations('pages.bike-camper.productSpecification');
  const tDimension = useTranslations('pages.teardrop.productSpecification');
  const tModel = useTranslations('products.bike-camper.models');

  // Espace avant les deux-points en français seulement
  const colon = useLocale() === 'fr' ? '\u00a0:' : ':';

  // « 211 x 95 cm » : longueur puis largeur
  const [length, width] = tModel('classic.specifications.externalDimensions')
    .replace(' cm', '')
    .split(' x ');

  // 3 : largeur, 4 : longueur
  const label = (index: number, value: string) => (
    <figcaption className='mt-1'>
      <Typography variant='body2' className='text-center'>
        {tDimension(`${index}.title`)}
        {colon}{' '}
        <span className='whitespace-nowrap font-medium'>{value} cm</span>
      </Typography>
    </figcaption>
  );

  return (
    <Section className='bg-white'>
      <Container className='flex-col'>
        <SectionTitle title={t('title')} />
        <div className='flex w-full flex-col items-center gap-6 rounded-3xl bg-grey px-4 py-6 md:flex-row md:items-end md:px-8 md:py-8'>
          <figure className='w-full md:flex-[740]'>
            <img
              src='/bike-camper/spec.svg'
              alt=''
              width={740}
              height={440}
              className='h-auto w-full'
            />
            {label(4, length)}
          </figure>
          <div className='flex w-1/2 items-stretch gap-1 md:w-auto md:flex-[370]'>
            <figure className='min-w-0 flex-1'>
              <img
                src='/bike-camper/spec-front.svg'
                alt=''
                width={335}
                height={440}
                className='h-auto w-full'
              />
              {label(3, width)}
            </figure>
            <div className='flex rotate-180 items-center justify-center pt-6 [writing-mode:vertical-rl]'>
              <Typography variant='body2' className='text-center'>
                {tDimension('2.title')}
                {colon}{' '}
                <span className='whitespace-nowrap font-medium'>
                  {t('3.value')}
                </span>
              </Typography>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
