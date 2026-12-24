import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  lang: SupportedLanguage;
  items: BreadcrumbItem[];
  light?: boolean;
  className?: string;
}

export function Breadcrumbs({ lang, items, light = false, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-1.5 text-xs', className)}>
      <Link
        to={buildLocalizedPath(lang, '/')}
        className={cn(
          'uppercase tracking-widecaps transition-colors',
          light ? 'text-ivory/75 hover:text-gold-300' : 'text-charcoal-400 hover:text-forest-800'
        )}
      >
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight
            className={cn('h-3 w-3', light ? 'text-ivory/40' : 'text-charcoal-300')}
          />
          {item.path ? (
            <Link
              to={buildLocalizedPath(lang, item.path)}
              className={cn(
                'uppercase tracking-widecaps transition-colors',
                light ? 'text-ivory/75 hover:text-gold-300' : 'text-charcoal-400 hover:text-forest-800'
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              aria-current="page"
              className={cn(
                'uppercase tracking-widecaps font-medium',
                light ? 'text-gold-300' : 'text-forest-900'
              )}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
