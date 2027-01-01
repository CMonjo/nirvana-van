'use client';
import React from 'react';
import Section from '@/components/atoms/section';
import Container from '@/components/atoms/container';
import Typography from '@/components/atoms/typography';
import SectionTitle from '@/components/sections/title';
import { useLocale, useTranslations } from 'next-intl';
import { ProductType } from '@/products/types';

// Zones et cotes mesurées sur public/<produit>/spec.png (3652 x 1089 px) :
// vue de côté de x = 199 à 2215, vue arrière de x = 2413 à 3453, toit à y = 47.
const Drawing = ({
  productKey,
  viewBox,
  lines,
}: {
  productKey: ProductType;
  viewBox: string;
  lines: string;
}) => (
  <svg viewBox={viewBox} className='h-auto w-full' aria-hidden>
    <image href={`/${productKey}/spec.png`} width={3652} height={1089} />
    <path
      d={lines}
      fill='none'
      stroke='#F1722A'
      strokeWidth={2}
      vectorEffect='non-scaling-stroke'
    />
  </svg>
);

export default function Specification({
  productKey,
}: {
  productKey: ProductType;
}) {
  const t = useTranslations(`pages.${productKey}.productSpecification`);

  // Espace avant les deux-points en français seulement
  const colon = useLocale() === 'fr' ? '\u00a0:' : ':';

  // 1 : poids, 2 : hauteur, 3 : largeur, 4 : longueur, 5 : permis
  const Label = ({ index }: { index: number }) => (
    <Typography variant='body2' className='text-center'>
      {t(`${index}.title`)}
      {colon}{' '}
      <span className='whitespace-nowrap font-medium'>
        {t(`${index}.value`)}
      </span>
    </Typography>
  );

  return (
    <Section className={`bg-white`}>
      <Container className='flex-col'>
        <SectionTitle title={t('title')} />
        <div className='flex w-full flex-col gap-6 rounded-3xl bg-grey px-4 py-6 md:px-8 md:py-8'>
          <div className='flex w-full flex-col items-center gap-6 md:flex-row md:items-end'>
            <figure className='w-full md:flex-[2060]'>
              <Drawing
                productKey={productKey}
                viewBox='180 0 2060 1170'
                lines='M199 1140H2215 M199 1115V1165 M2215 1115V1165'
              />
              <figcaption className='mt-1'>
                <Label index={4} />
              </figcaption>
            </figure>

            <div className='flex w-2/3 items-stretch gap-1 md:w-auto md:flex-[1180]'>
              <figure className='min-w-0 flex-1'>
                <Drawing
                  productKey={productKey}
                  viewBox='2395 0 1160 1170'
                  lines='M2413 1140H3453 M2413 1115V1165 M3453 1115V1165 M3330 47H3535 M3470 1089H3535 M3510 47V1089'
                />
                <figcaption className='mt-1'>
                  <Label index={3} />
                </figcaption>
              </figure>
              <div className='flex rotate-180 items-center justify-center pt-6 [writing-mode:vertical-rl]'>
                <Label index={2} />
              </div>
            </div>
          </div>

          <div className='flex w-full flex-col items-center justify-center gap-2 md:flex-row md:gap-8'>
            {[1, 5].map((index) => (
              <div key={index} className='rounded-full bg-white px-4 py-2'>
                <Label index={index} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
