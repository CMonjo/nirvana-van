'use client';
import React from 'react';
import Image from 'next/image';
import { motion, MotionProps } from 'framer-motion';
import Typography from '../atoms/typography';

type BentoItemProps = React.HTMLAttributes<HTMLDivElement> & {
  className: string;
} & MotionProps;

const BentoItem = ({ className, ...rest }: BentoItemProps) => {
  return (
    <motion.div
      variants={{
        initial: {
          scale: 0.5,
          y: 50,
          opacity: 0,
        },
        animate: {
          scale: 1,
          y: 0,
          opacity: 1,
        },
      }}
      whileHover={
        {
          // rotate: '0.5deg',
        }
      }
      transition={{
        type: 'spring',
        mass: 3,
        stiffness: 400,
        damping: 50,
      }}
      className={`rounded-lg ${className}`}
      {...rest}
    />
  );
};

const BentoImage = ({
  url,
  text,
  alt,
}: {
  url: string;
  text?: string;
  alt?: string;
}) => {
  return (
    <div className='relative h-full w-full items-center justify-center rounded-3xl '>
      {text ? (
        <div className='absolute inset-0 z-20 flex items-end p-3 text-white md:p-4'>
          <Typography
            variant='h2-acorn'
            className='hyphens-auto break-words !text-lg !leading-tight md:!text-xl'
          >
            {text}
          </Typography>
        </div>
      ) : null}
      <Image
        fill
        sizes='(min-width: 768px) 50vw, 100vw'
        src={url}
        alt={alt || text || 'Nirvana Van'}
        className='rounded-lg object-cover'
      />
    </div>
  );
};

const BentoText = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => {
  return (
    <div className='relative flex h-full w-full flex-col items-center justify-center gap-2 rounded-3xl p-6 text-white'>
      <Typography variant='h2-acorn' className={description ? 'mb-1' : ''}>
        {title}
      </Typography>
      {description ? (
        <Typography variant='body1' className='text-center'>
          {description}
        </Typography>
      ) : null}
    </div>
  );
};

export { BentoItem, BentoImage, BentoText };
