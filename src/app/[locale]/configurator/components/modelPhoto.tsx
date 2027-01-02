import React from 'react';
import Image from 'next/image';
import { ralColors } from '@/products/ralColors';
import { IModel, IProductConfig } from '@/products/types';

// Photo du modèle, repeinte dans la teinte choisie. Pour chaque modèle,
// public/configurator-color contient deux calques aux proportions de la photo :
// <modèle>_mask.webp (la carrosserie) et <modèle>_shade.webp (ombres, reflets).
// Si la photo d'un modèle change, il faut refaire ses deux calques.
export default function ModelPhoto({
  model,
  alt,
  configuration,
  sizes,
}: {
  model: IModel;
  alt: string;
  configuration: IProductConfig | null;
  sizes: string;
}) {
  const selected = (category: string) =>
    configuration?.selectedOptions.find((o) => o.category === category)?.key;

  const shades = ralColors.find(
    (c) => c.color === selected('main_color')
  )?.shades;
  const shade =
    shades?.find((s) => s.code === selected('shade_color')) || shades?.[0];

  const layer = `/configurator-color/${model.key}`;
  const mask = `url(${layer}_mask.webp) center / cover no-repeat`;

  return (
    <>
      <Image
        fill
        src={`${model.image}`}
        alt={alt}
        sizes={sizes}
        className='rounded-3xl object-cover'
      />
      {shade ? (
        <div
          aria-hidden
          className='absolute inset-0 overflow-hidden rounded-3xl'
        >
          <div
            className='absolute inset-0 transition-colors duration-300'
            style={{ backgroundColor: shade.hex, mask, WebkitMask: mask }}
          >
            <div
              className='absolute inset-0 bg-cover bg-center'
              style={{ backgroundImage: `url(${layer}_shade.webp)` }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
