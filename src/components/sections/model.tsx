import React, { useMemo } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import Transition from '../atoms/transition';
import Typography from '../atoms/typography';
import { ProductType } from '@/products/types';
import { products } from '@/products/products';
import { useTranslations } from 'next-intl';

const Model = ({
  productKey,
  onClick,
  href,
  customImage,
  button,
  stacked = false,
}: {
  // Photo entière au-dessus, titre et bouton en dessous
  stacked?: boolean;
  productKey: ProductType;
  onClick?: (productKey: ProductType) => void;
  // Avec stacked : toute la carte devient un vrai lien
  href?: string;
  customImage?: string;
  button: React.ReactNode;
}) => {
  const tProduct = useTranslations(`products.${productKey}`);

  const product: any = useMemo(() => {
    return products.find((p: any) => p.key === productKey);
  }, [productKey]);

  const handleClick = () => {
    if (onClick) onClick(productKey);
  };

  if (stacked) {
    return (
      <Link
        href={href || `/${productKey}`}
        className='flex w-full flex-col overflow-hidden rounded-3xl bg-grey text-dark'
      >
        <div className='relative aspect-[3/2] w-full'>
          <Image
            src={customImage || product.image}
            alt={tProduct(`name`)}
            fill
            sizes='(min-width: 1024px) 40vw, 100vw'
            className='object-cover object-center'
          />
        </div>
        <div className='flex items-center justify-between gap-3 px-4 py-3 md:px-6'>
          <Typography
            variant='h2-acorn'
            html='h3'
            className='font-acorn !text-2xl font-medium md:!text-3xl'
          >
            {tProduct(`name`)}
          </Typography>
          {button}
        </div>
      </Link>
    );
  }

  return (
    <div
      onClick={handleClick}
      className={`relative flex h-[450px] w-full flex-col items-center justify-between rounded-3xl px-4 py-8 pt-12 text-center text-white ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className='z-10'>
        <Transition>
          <Typography
            variant='h2-acorn'
            className='font-acorn !text-4xl font-medium'
          >
            {tProduct(`name`)}
          </Typography>
        </Transition>
        {/* <p className='font-lg my-3 mt-2 font-kobe11 text-2xl'>
          {t('description')}
        </p> */}
      </div>
      {button ? <div className='z-10'>{button}</div> : null}

      <Image
        src={customImage || product.image}
        alt={tProduct(`name`)}
        fill
        sizes='(min-width: 768px) 40vw, 100vw'
        style={{ objectFit: 'cover' }}
        className='rounded-3xl'
      />
    </div>
  );
};

export default Model;
