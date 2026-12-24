import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';

export interface DestinationCardData {
  slug: string;
  name: string;
  region: string;
  summary: string;
  image: string;
}

interface DestinationCardProps {
  destination: DestinationCardData;
  lang: SupportedLanguage;
}

export function DestinationCard({ destination, lang }: DestinationCardProps) {
  return (
    <Link
      to={buildLocalizedPath(lang, `/destinations/${destination.slug}`)}
      className="group relative block aspect-[3/4] overflow-hidden bg-forest-950"
    >
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 editorial-image-overlay" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-ivory space-y-2">
        <p className="text-[11px] uppercase tracking-editorial text-gold-300">
          {destination.region}
        </p>
        <div className="flex items-end justify-between gap-3">
          <h3 className="font-serif text-3xl font-normal text-ivory">
            {destination.name}
          </h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/40 text-ivory transition-colors group-hover:border-gold-300 group-hover:bg-gold-400 group-hover:text-charcoal-900">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="text-sm text-ivory-200/85 line-clamp-2 pt-1">
          {destination.summary}
        </p>
      </div>
    </Link>
  );
}
