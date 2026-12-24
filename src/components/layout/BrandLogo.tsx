import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official Bunda Missionary Tours emblem (unmodified client logo).
 */
export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className,
}: BrandLogoProps) {
  const isLight = variant === 'light';
  const imgSizes = {
    sm: 'h-9 w-9 sm:h-10 sm:w-10',
    md: 'h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14',
    lg: 'h-11 w-11 sm:h-14 sm:w-14 md:h-[4.5rem] md:w-[4.5rem]',
  }[size];

  return (
    <div className={cn('inline-flex items-center gap-2.5 sm:gap-3 select-none', className)}>
      <img
        src="/assets/bunda-logo.png"
        alt="Bunda Missionary Tours official logo"
        className={cn(
          imgSizes,
          'object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)]'
        )}
      />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'font-serif text-base sm:text-lg md:text-xl font-semibold tracking-wide',
              isLight ? 'text-ivory' : 'text-forest-950'
            )}
          >
            Bunda Missionary
          </span>
          <span
            className={cn(
              'mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em]',
              isLight ? 'text-gold-300' : 'text-terracotta-600'
            )}
          >
            Tours · Zanzibar
          </span>
        </div>
      )}
    </div>
  );
}
