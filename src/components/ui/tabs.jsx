import React, { createContext, useContext } from 'react';
import { cn } from './utils';

const TabsCtx = createContext({ value: '', onValueChange: () => {} });

export function Tabs({ value, onValueChange, children, className }) {
  return (
    <TabsCtx.Provider value={{ value, onValueChange }}>
      <div className={className}>{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ className, ...props }) {
  return <div className={cn('inline-flex gap-1 p-1', className)} {...props} />;
}

export function TabsTrigger({ value, className, children }) {
  const ctx = useContext(TabsCtx);
  const active = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.onValueChange(value)}
      className={cn('rounded-xl px-3 py-1.5 text-sm', active ? 'bg-white shadow' : 'opacity-70 hover:opacity-100', className)}
    >
      {children}
    </button>
  );
}
