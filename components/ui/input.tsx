import * as React from 'react';
import { cn } from '@/lib/utils';

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none ring-brand/30 placeholder:text-zinc-400 focus:ring dark:border-zinc-700 dark:bg-zinc-900', className)} {...props} />;
}
