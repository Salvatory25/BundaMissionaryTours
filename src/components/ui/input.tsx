import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-sm text-charcoal placeholder:text-charcoal-400 transition-colors focus-visible:outline-none focus-visible:border-forest-700 focus-visible:ring-1 focus-visible:ring-forest-700 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
