'use client';
import React from 'react';
import Container from '@/components/atoms/container';
import Button from '@/components/atoms/button';
import Section from '@/components/atoms/section';
import Model from '@/components/sections/model';
import SectionTitle from '@/components/sections/title';
import { useTranslations } from 'next-intl';
import Typography from '@/components/atoms/typography';

export default function Models() {
  const t = useTranslations('pages.home.models');
  const tAction = useTranslations('actions');

  return (
    <Section className='bg-white'>
      <Container className='flex-col'>
        <SectionTitle title={t('title')} />
        <Typography variant='h3' className='mb-4 text-center'>
          {t('description')}
        </Typography>
        <div className='flex w-full flex-col gap-8 lg:flex-row'>
          <Model
            stacked
            productKey='teardrop'
            href='/teardrop'
            button={
              <Button as='span' color={'orange'} size='medium'>
                {tAction('discover')}
              </Button>
            }
          />

          <Model
            stacked
            productKey='bike-camper'
            href='/bike-camper'
            button={
              <Button as='span' color={'green'} size='medium'>
                {tAction('discover')}
              </Button>
            }
          />
        </div>
      </Container>
    </Section>
  );
}
