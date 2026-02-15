'use client';

import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const VARIANT_CLASSES = {
  primary: 'bg-leaf-500 text-soil-50 active:bg-leaf-600',
  secondary: 'bg-soil-800 text-soil-200 active:bg-soil-700',
  danger: 'bg-blight-red text-soil-50 active:bg-blight-red/80',
  ghost: 'bg-transparent text-soil-400 active:bg-soil-800',
} as const;

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-base min-h-touch',
  lg: 'px-6 py-3.5 text-lg min-h-touch',
} as const;

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className = '', children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center font-medium rounded-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-400 disabled:opacity-50 disabled:pointer-events-none active:scale-95 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
