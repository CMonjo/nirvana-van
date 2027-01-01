'use client';
import React from 'react';
import Transition from '../atoms/transition';

export default function SectionTitle({
  title,
  className = '',
  as: Heading = 'h2',
}: {
  title: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <Transition>
      <Heading
        className={`text-center font-kobe11 text-2xl font-medium md:text-4xl ${className}`}
      >
        {title}
      </Heading>
    </Transition>
  );
}
