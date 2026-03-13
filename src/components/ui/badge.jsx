import React from 'react';
import { cn } from './utils';

export function Badge({ className, variant = 'default', ...props }) {
  const style = variant === 'outline' ? 'border border-black/20 bg-transparent' : 'bg-black text-white';
  return <span className={cn('inline-flex items-center px-2.5 py-0.5 text-xs font-medium', style, className)} {...props} />;
}
