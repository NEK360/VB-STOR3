import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { type ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  target?: string;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  disabled,
  type = 'button',
  href,
  target,
  fullWidth,
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 select-none cursor-pointer',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    fullWidth && 'w-full',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    {
      'bg-black text-white hover:bg-gray-900 focus-visible:ring-black': variant === 'primary',
      'bg-white text-black hover:bg-gray-100 focus-visible:ring-gray-300 border border-gray-200':
        variant === 'secondary',
      'border-2 border-black text-black hover:bg-black hover:text-white focus-visible:ring-black':
        variant === 'outline',
      'text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-300': variant === 'ghost',
      'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500': variant === 'danger',
      'px-3 py-1.5 text-xs': size === 'sm',
      'px-5 py-2.5 text-sm': size === 'md',
      'px-8 py-4 text-base': size === 'lg',
    },
    className
  );

  const springTransition = { type: 'spring' as const, stiffness: 400, damping: 17 };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        className={base}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.97 }}
        transition={springTransition}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={springTransition}
    >
      {children}
    </motion.button>
  );
}
