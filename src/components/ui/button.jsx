import React from 'react';
import { cn } from './utils';

const variants = {
  default: 'bg-black text-white border-black hover:opacity-90',
  outline: 'bg-transparent text-black border-black/20 hover:bg-black/5',
  secondary: 'bg-black/10 text-black border-transparent hover:bg-black/20',
};

const sizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-8 px-3 text-sm',
};

export function Button({ className, variant = 'default', size = 'default', ...props }) {
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-md border transition-colors', variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
