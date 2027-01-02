'use client';
import { useParams, usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

const headerLinks = [
  { name: 'home', href: '/', icon: HomeOutlinedIcon },
  { name: 'teardrop', href: '/teardrop', icon: null },
  {
    name: 'bike-camper',
    href: '/bike-camper',
    icon: null,
  },
  { name: 'configurator', href: '/configurator', icon: null },
];

const footerLinks = [
  { name: 'home', href: '/', icon: null },
  { name: 'teardrop', href: '/teardrop', icon: null },
  {
    name: 'bike-camper',
    href: '/bike-camper',
    icon: null,
  },
  { name: 'configurator', href: '/configurator', icon: null },
  { name: 'contact', href: '/contact', icon: null },
];

const NavigationItem = ({
  name,
  link,
  color,
  compact = false,
  icon: Icon,
}: {
  compact?: boolean;
  icon?: React.ElementType | null;
  name: string;
  link: string;
  color: 'black' | 'white';
}) => {
  const [isActive, setIsActive] = useState(false);
  const [showDot, setShowDot] = useState(false);
  const pathname = usePathname();
  const params = useParams();

  useEffect(() => {
    const localePrefix = params.locale ? `/${params.locale}` : '';
    const path = link === '/' ? localePrefix : `${localePrefix}${link}`;
    if (path === pathname) {
      setIsActive(true);
      setShowDot(true);
    }
  }, [link, pathname, params.locale]);

  const onHover = (status: 'enter' | 'leave') => {
    if (isActive) return;
    setShowDot(status === 'enter');
  };

  return (
    <Link
      href={link}
      className='group relative block'
      aria-label={Icon ? name : undefined}
      onMouseEnter={() => onHover('enter')}
      onMouseLeave={() => onHover('leave')}
    >
      <div>
        {Icon ? (
          <div className='flex h-7 items-center'>
            <Icon className={`text-${color}`} />
          </div>
        ) : (
          <h3
            className={`font-kobe11 font-normal text-${color} ${
              compact ? 'text-base md:text-xl' : 'text-xl'
            }`}
          >
            {name}
          </h3>
        )}
        <motion.div
          className={`absolute inset-x-0 mt-1 h-0.5 rounded-full bg-${color}`}
          initial={{ opacity: 0, y: -5 }}
          animate={showDot ? { opacity: 1, y: 0 } : { opacity: 0, y: -5 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </Link>
  );
};

export default function Navigation({
  color,
  nav,
  compact = false,
}: {
  color: 'black' | 'white';
  nav: 'header' | 'footer';
  // Liens côte à côte et plus petits : réservé au bas de page (le menu sur
  // téléphone utilise aussi nav='footer')
  compact?: boolean;
}) {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const params = useParams();
  const [hideHome, setHideHome] = useState(false);

  useEffect(() => {
    const localePrefix = params.locale ? `/${params.locale}` : '';
    if (`${localePrefix}` === pathname) {
      setHideHome(true);
    } else {
      setHideHome(false);
    }
  }, [pathname, params.locale]);

  const links = nav === 'header' ? headerLinks : footerLinks;

  return (
    <div
      className={
        compact
          ? 'flex flex-wrap items-center justify-center gap-x-4 gap-y-1 md:gap-8'
          : 'flex flex-col items-center gap-4 md:flex-row md:gap-8'
      }
    >
      {links.map((link) => {
        // Dans le menu du haut, l'accueil reste visible, même sur l'accueil
        if (hideHome && link.href === '/' && nav !== 'header') {
          return <div className='hidden' key={link.name.toLocaleLowerCase()} />;
        }

        return (
          <div key={link.name.toLocaleLowerCase()}>
            <NavigationItem
              link={link.href}
              name={t(link.name)}
              color={color}
              compact={compact}
              icon={nav === 'header' ? link.icon : null}
            />
          </div>
        );
      })}
    </div>
  );
}
