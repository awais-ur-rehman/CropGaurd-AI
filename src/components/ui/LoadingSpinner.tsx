import { Leaf } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
} as const;

export default function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  return (
    <Leaf
      className={`${SIZE_MAP[size]} text-leaf-400 animate-breathe ${className}`}
      strokeWidth={1.75}
      role="status"
      aria-label="Loading"
    />
  );
}
