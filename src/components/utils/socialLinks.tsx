'use client';
import React, { useEffect, useState } from 'react';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkWrapper from './LinkWrapper';

const sizes = [
  {
    size: 'small',
    youtube: 28,
    facebook: 24,
    instagram: 24,
  },
  {
    size: 'medium',
    youtube: 46,
    facebook: 38,
    instagram: 38,
  },
];

export default function SocialLinks({
  size = 'small',
  className,
}: {
  size?: 'small' | 'medium';
  className?: string;
}) {
  const [fontSize, setFontSize] = useState<any>(sizes[0]);

  useEffect(() => {
    if (!size) return;
    setFontSize(sizes.find((s) => s.size === size));
  }, [size]);

  return (
    <div
      className={`flex items-center justify-center gap-4 text-black ${className}`}
    >
      <LinkWrapper
        href='https://www.youtube.com/@nirvanavan'
        target='_blank'
        aria-label='Nirvana Van, YouTube'
      >
        <YouTubeIcon style={{ fontSize: fontSize.youtube }} />
      </LinkWrapper>
      <LinkWrapper
        href='https://www.facebook.com/people/Nirvana-van/100087201987137/'
        target='_blank'
        aria-label='Nirvana Van, Facebook'
      >
        <FacebookIcon style={{ fontSize: fontSize.facebook }} />
      </LinkWrapper>
      <LinkWrapper
        href='https://www.instagram.com/nirvanavan_/'
        target='_blank'
        aria-label='Nirvana Van, Instagram'
      >
        <InstagramIcon style={{ fontSize: fontSize.instagram }} />
      </LinkWrapper>
    </div>
  );
}
