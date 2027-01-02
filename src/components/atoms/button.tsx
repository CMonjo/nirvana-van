import React from 'react';
import clsx from 'clsx';

export default function Button({
  onClick,
  children,
  className,
  color = 'orange',
  icon,
  variant = 'filled',
  size = 'medium',
  disabled = false,
  textColor,
  as: Tag = 'button',
}: {
  // 'span' quand le bouton est déjà dans un lien
  as?: 'button' | 'span';
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  color?: 'white' | 'orange' | 'green';
  textColor?: 'white' | 'orange' | 'green';
  variant?: 'filled' | 'outlined';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}) {
  const bgClass = clsx({
    'bg-green': color === 'green' && variant === 'filled',
    'bg-white': color === 'white' && variant === 'filled',
    'bg-orange': color === 'orange' && variant === 'filled',
    'bg-transparent': variant === 'outlined',
  });

  const borderClass = clsx({
    border: variant === 'outlined',
    'border-transparent': variant === 'filled',
    'border-green': color === 'green' && variant === 'outlined',
    'border-white': color === 'white' && variant === 'outlined',
    'border-orange': color === 'orange' && variant === 'outlined',
  });

  // Dark text on filled buttons: white on orange or green is hard to read
  const textClass = clsx({
    'text-dark': variant === 'filled',
    'text-orange':
      variant === 'outlined' &&
      (textColor === 'orange' || (!textColor && color === 'orange')),
    'text-white':
      variant === 'outlined' &&
      (textColor === 'white' || (!textColor && color === 'white')),
    'text-green':
      variant === 'outlined' &&
      (textColor === 'green' || (!textColor && color === 'green')),
  });

  const hoverBgClass = clsx({
    'hover:bg-green': color === 'green' && variant === 'outlined',
    'hover:bg-white': color === 'white' && variant === 'outlined',
    'hover:bg-orange': color === 'orange' && variant === 'outlined',
    'hover:opacity-90': variant === 'filled',
  });

  const hoverTextClass = clsx({
    'hover:text-dark': variant === 'outlined',
  });

  const sizeClass = clsx({
    'text-xs px-3 py-1': size === 'small',
    'text-sm px-5 py-2': size === 'medium',
    'text-base px-6 py-3': size === 'large',
  });

  const disabledClass = clsx({
    'cursor-not-allowed': disabled,
    'bg-green': disabled && color === 'green' && variant === 'outlined',
    'bg-white': disabled && color === 'white' && variant === 'outlined',
    'bg-orange': disabled && color === 'orange' && variant === 'outlined',
    'opacity-90': disabled && variant === 'filled',
    'text-dark': disabled && variant === 'outlined',
  });

  return (
    <Tag
      onClick={onClick}
      disabled={Tag === 'button' ? disabled : undefined}
      className={clsx(
        bgClass,
        borderClass,
        hoverBgClass,
        textClass,
        hoverTextClass,
        sizeClass,
        disabledClass,
        'border-3 flex items-center rounded-full border font-acorn font-medium transition-all duration-300',
        className
      )}
    >
      {icon ? <span className={clsx(`mr-1`)}>{icon}</span> : null}
      <span>{children}</span>
    </Tag>
  );
}
