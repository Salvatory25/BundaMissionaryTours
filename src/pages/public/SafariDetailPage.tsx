import { Link, useOutletContext, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Car,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SeoHead } from '@/lib/seo';
import { formatMoney, formatPricingBasis } from '@/lib/currency';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicSiteSettings, usePublicTours } from '@/hooks/usePublicContent';

export function SafariDetailPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { slug } = useParams<{ slug: string }>();
  const { data: toursData } = usePublicTours(lang);
  const { data: settings } = usePublicSiteSettings();
  const tour = (toursData?.tours ?? []).find((t) => t.slug === slug);

  if (!tour) {
    return (
      <EditorialSection
        eyebrow="Not Found"
        title="Experience Not Found"
        subtitle="The itinerary you requested could not be found."
      >
        <Button asChild variant="outline">
          <Link to={buildLocalizedPath(lang, '/safaris')}>
            <ArrowLeft className="h-4 w-4" />
            Back to All Experiences
          </Link>
        </Button>
      </EditorialSection>
    );
  }

  const formattedPrice = formatMoney(tour.price, tour.currency);
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello Bunda Missionary Tours, I would like to inquire about "${tour.title}" (${tour.days} Days).`
      )}`
    : null;

  return (
    <>
      <SeoHead
        title={`${tour.title} (${tour.days} Days)`}
        description={tour.shortDescription}
        lang={lang}
        canonicalPath={`/safaris/${tour.slug}`}
        image={tour.coverImage}
        imageAlt={tour.title}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Safaris & Journeys', path: '/safaris' },
          { name: tour.title },
        ]}
        structuredData={{
          '@type': 'TouristTrip',
          name: tour.title,
          description: tour.fullDescription || tour.shortDescription,
          image: tour.coverImage,
          touristType: tour.tourType,
          provider: {
            '@type': 'TravelAgency',
            name: 'Bunda Missionary Tours',
            telephone: '+255678012692',
          },
          itinerary: tour.itinerary.map((day) => ({
            '@type': 'Action',
            name: `Day ${day.dayNumber}: ${day.title}`,
            description: day.description,
          })),
          ...(tour.price
            ? {
                offers: {
                  '@type': 'Offer',
                  price: tour.price,
                  priceCurrency: tour.currency || 'USD',
                  availability: 'https://schema.org/InStock',
                },
              }
            : {}),
        }}
      />

      <PageHero
        lang={lang}
        eyebrow={tour.categoryLabel}
        title={tour.title}
        subtitle={tour.shortDescription}
        image={tour.coverImage}
        breadcrumbs={[
          { label: 'Experiences', path: '/safaris' },
          { label: tour.title },
        ]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Quick Fact Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-ivory-300 py-6">
              <div>
                <p className="text-[11px] uppercase tracking-widecaps text-charcoal-400">
                  Duration
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-forest-950">
                  <Clock className="h-4 w-4 text-gold-600" />
                  {tour.days} Days / {tour.nights} Nights
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widecaps text-charcoal-400">
                  Start Point
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-forest-950">
                  <MapPin className="h-4 w-4 text-gold-600" />
                  {tour.startingLocation}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widecaps text-charcoal-400">
                  Group Size
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-forest-950">
                  <Users className="h-4 w-4 text-gold-600" />
                  {tour.minTravelers}–{tour.maxTravelers} Guests
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widecaps text-charcoal-400">
                  Style
                </p>
                <p className="mt-1 text-sm font-medium text-forest-950">{tour.tourType}</p>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="editorial-heading-md text-forest-950">Journey Overview</h2>
                {tour.isDemo && <Badge variant="demo">Sample Itinerary</Badge>}
              </div>
              <p className="text-base leading-relaxed text-charcoal-600">
                {tour.fullDescription}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              <h2 className="editorial-heading-md text-forest-950">Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal-700 bg-ivory-50 border border-ivory-300 p-4"
                  >
                    <Check className="h-4 w-4 text-gold-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="space-y-4">
              <h2 className="editorial-heading-md text-forest-950">Day-by-Day Itinerary</h2>
              <Accordion type="multiple" defaultValue={['day-1']} className="border-t border-ivory-300">
                {tour.itinerary.map((day) => (
                  <AccordionItem key={day.dayNumber} value={`day-${day.dayNumber}`}>
                    <AccordionTrigger>
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-sans font-semibold uppercase tracking-editorial text-gold-600">
                          Day {day.dayNumber}
                        </span>
                        <span>{day.title}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <p>{day.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-charcoal-600">
                        <div className="flex items-center gap-2 bg-ivory-200/70 p-3">
                          <BedDouble className="h-4 w-4 text-forest-700 shrink-0" />
                          <span>{day.accommodation}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-ivory-200/70 p-3">
                          <Utensils className="h-4 w-4 text-forest-700 shrink-0" />
                          <span>{day.meals}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-ivory-200/70 p-3">
                          <Car className="h-4 w-4 text-forest-700 shrink-0" />
                          <span>{day.transport}</span>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Included & Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-ivory-300 bg-ivory-50 p-6 space-y-4">
                <h3 className="font-serif text-2xl text-forest-950">Included</h3>
                <ul className="space-y-2.5 text-sm text-charcoal-600">
                  {tour.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-forest-700 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-ivory-300 bg-ivory-50 p-6 space-y-4">
                <h3 className="font-serif text-2xl text-forest-950">Excluded</h3>
                <ul className="space-y-2.5 text-sm text-charcoal-600">
                  {tour.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="h-4 w-4 text-earth-clay mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-ivory-300 bg-ivory-50 p-7 space-y-6">
              <div className="space-y-1 border-b border-ivory-300 pb-5">
                <p className="eyebrow">Quotation & Availability</p>
                {formattedPrice ? (
                  <p className="font-serif text-3xl text-forest-950">
                    {formattedPrice}{' '}
                    <span className="text-xs font-sans uppercase tracking-widecaps text-charcoal-500">
                      {formatPricingBasis(tour.pricingBasis)}
                    </span>
                  </p>
                ) : (
                  <p className="font-serif text-2xl text-forest-950">
                    Custom Quotation Upon Request
                  </p>
                )}
                <p className="text-xs text-charcoal-500 pt-1">
                  Availability and final itemized pricing are confirmed by our Zanzibar team
                  before any payment is collected.
                </p>
              </div>

              <div className="space-y-3">
                <Button asChild variant="primary" size="lg" className="w-full">
                  <Link to={`${buildLocalizedPath(lang, '/booking')}?tour=${tour.slug}`}>
                    Request Tour Booking
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="md" className="w-full">
                  <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                    Customize This Itinerary
                  </Link>
                </Button>

                {whatsappUrl && (
                  <Button asChild variant="subtle" size="md" className="w-full">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      Inquire via WhatsApp
                    </a>
                  </Button>
                )}
              </div>

              <div className="pt-4 border-t border-ivory-300 text-xs text-charcoal-500 space-y-1.5">
                <p>✓ Private customizable departure dates</p>
                <p>✓ Itemized USD / EUR / TZS quotation</p>
                <p>✓ Direct support from Zanzibar, Tanzania</p>
              </div>
            </div>
          </aside>
        </div>
      </EditorialSection>
    </>
  );
}
