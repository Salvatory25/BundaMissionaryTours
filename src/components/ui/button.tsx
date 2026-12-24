import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-forest-800 text-ivory hover:bg-forest-900 border border-forest-800',
        gold:
          'bg-gold-300 text-charcoal-900 hover:bg-gold-200 border border-gold-300 font-semibold',
        terracotta:
          'bg-terracotta-600 text-ivory hover:bg-terracotta-700 border border-terracotta-600',
        outline:
          'border border-forest-800/30 bg-transparent text-forest-900 hover:border-forest-800 hover:bg-forest-800 hover:text-ivory',
        outlineLight:
          'border border-ivory/60 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-forest-900',
        ghost:
          'bg-transparent text-charcoal hover:bg-ivory-200/80',
        subtle:
          'bg-ivory-200 text-forest-900 hover:bg-ivory-300',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        link:
          'text-forest-800 underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-4 text-xs uppercase tracking-widecaps',
        md: 'h-11 px-6 text-xs uppercase tracking-widecaps',
        lg: 'h-13 px-8 py-3.5 text-xs uppercase tracking-editorial',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
