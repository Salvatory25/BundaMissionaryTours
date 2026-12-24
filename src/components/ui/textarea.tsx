import * as React from 'react';
import { cn } from '@/lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[110px] w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-400 transition-colors focus-visible:outline-none focus-visible:border-forest-700 focus-visible:ring-1 focus-visible:ring-forest-700 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
