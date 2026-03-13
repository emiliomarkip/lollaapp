import React from 'react';
import { cn } from './utils';

export function Input({ className, ...props }) {
  return <input className={cn('h-10 w-full rounded-md border border-black/20 bg-white px-3 text-sm', className)} {...props} />;
}
