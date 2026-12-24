import { Link } from 'react-router-dom';
import { formatMoney, type PricingBasis } from '@/lib/currency';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { prefetchRoute } from '@/lib/routePrefetch';

export interface TourCardData {
  slug: string;
  title: string;
  tierLabel?: string;
  category: string;
  destination: string;
  days: number;
  nights: number;
  shortDescription: string;
  coverImage: string;
  price?: number | null;
  currency?: string;
  pricingBasis?: PricingBasis;
  isDemo?: boolean;
}

interface TourCardProps {
  tour: TourCardData;
  lang: SupportedLanguage;
  ctaLabel?: string;
}

export function TourCard({ tour, lang, ctaLabel = 'Read the itinerary' }: TourCardProps) {
  const formattedPrice = formatMoney(tour.price, tour.currency || 'USD');
  const routeStops = tour.destination
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const visibleStops = routeStops.slice(0, 3);
  const extraCount = Math.max(0, routeStops.length - visibleStops.length);

  return (
    <article
      onMouseEnter={() => prefetchRoute('safariDetail')}
      onTouchStart={() => prefetchRoute('safariDetail')}
      className="group flex flex-col h-full bg-white border border-ivory-300 shadow-[0_2px_14px_rgba(30,27,24,0.04)] transition-all hover:shadow-[0_10px_30px_rgba(30,27,24,0.09)]"
    >
      <Link
        to={buildLocalizedPath(lang, `/safaris/${tour.slug}`)}
        className="relative aspect-[16/11] overflow-hidden bg-espresso-900 block"
      >
        <img
          src={tour.coverImage}
          alt={tour.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Square Days Badge (Top-Left) */}
        <div className="absolute left-3.5 top-3.5 bg-white px-3 py-2 text-center shadow-md leading-none">
          <span className="block font-sans text-xl font-bold text-charcoal-900">
            {tour.days}
          </span>
          <span className="block text-[9px] font-semibold uppercase tracking-widest text-charcoal-500 mt-0.5">
            DAYS
          </span>
        </div>

        {/* Tier Badge (Bottom-Left) */}
        <div className="absolute left-3.5 bottom-3.5 flex items-center gap-2">
          <span className="bg-gold-400 text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-widecaps">
            {tour.tierLabel || tour.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 space-y-4">
        <div className="space-y-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-editorial text-gold-600">
            {tour.category}
          </p>
          <h3 className="font-sans text-lg font-bold text-charcoal-900 group-hover:text-olive-700 transition-colors leading-snug">
            <Link to={buildLocalizedPath(lang, `/safaris/${tour.slug}`)}>
              {tour.title}
            </Link>
          </h3>
        </div>

        {/* Vertical Dotted Route Stops Timeline (up to 3 + "and X more places") */}
        <ul className="space-y-1.5 text-xs text-charcoal-600 flex-1">
          {visibleStops.map((stop, idx) => (
            <li key={stop} className="flex items-center gap-2.5">
              <span
                className={
                  idx === 0
                    ? 'h-2 w-2 rounded-full bg-gold-400 shrink-0'
                    : 'h-2 w-2 rounded-full border border-gold-400 bg-white shrink-0'
                }
              />
              <span>{stop}</span>
            </li>
          ))}
          {extraCount > 0 && (
            <li className="pl-4 text-[11px] italic text-charcoal-400">
              and {extraCount} more {extraCount === 1 ? 'place' : 'places'}
            </li>
          )}
        </ul>

        {/* Starting Price + Read Itinerary CTA */}
        <div className="pt-4 border-t border-ivory-200 space-y-3">
          <div>
            {formattedPrice ? (
              <p className="text-xs text-charcoal-500">
                From{' '}
                <strong className="font-sans text-lg font-bold text-charcoal-900 mx-0.5">
                  {formattedPrice}
                </strong>{' '}
                per person
              </p>
            ) : (
              <span className="text-[11px] font-medium uppercase tracking-widecaps text-charcoal-500">
                Custom Quotation
              </span>
            )}
          </div>

          <Link
            to={buildLocalizedPath(lang, `/safaris/${tour.slug}`)}
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widecaps text-olive-700 hover:text-gold-500 transition-colors"
          >
            <span>{ctaLabel}</span>
            <img
              src="/assets/rhino-icon.png"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
