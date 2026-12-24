import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-widecaps transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-forest-800 text-ivory',
        gold: 'bg-gold-100 text-gold-600 border border-gold-300/60',
        ivory: 'bg-ivory-200 text-charcoal-700',
        outline: 'border border-charcoal-200 text-charcoal-700',
        demo: 'bg-amber-50 text-amber-900 border border-amber-300/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
