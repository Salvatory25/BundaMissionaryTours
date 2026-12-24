import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, Plane } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { TourCard } from '@/components/marketing/TourCard';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicDestinations, usePublicTours } from '@/hooks/usePublicContent';

export function DestinationDetailPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { slug } = useParams<{ slug: string }>();
  const { data: destData } = usePublicDestinations(lang);
  const { data: toursData } = usePublicTours(lang);

  const destination = (destData?.destinations ?? []).find((d) => d.slug === slug);

  if (!destination) {
    return (
      <EditorialSection
        eyebrow="Not Found"
        title="Destination Not Found"
        subtitle="The destination you requested is unavailable."
      >
        <Button asChild variant="outline">
          <Link to={buildLocalizedPath(lang, '/destinations')}>
            <ArrowLeft className="h-4 w-4" />
            All Destinations
          </Link>
        </Button>
      </EditorialSection>
    );
  }

  const relatedTours = (toursData?.tours ?? []).filter(
    (tour) =>
      tour.destinations.includes(destination.slug) ||
      tour.destination.toLowerCase().includes(destination.name.toLowerCase())
  );

  return (
    <>
      <SeoHead
        title={`${destination.name} Travel Guide & Safaris`}
        description={destination.summary}
        lang={lang}
        canonicalPath={`/destinations/${destination.slug}`}
        image={destination.mainImage}
        imageAlt={`${destination.name}, ${destination.region}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Destinations', path: '/destinations' },
          { name: destination.name },
        ]}
        structuredData={{
          '@type': 'TouristDestination',
          name: destination.name,
          description: destination.description || destination.summary,
          image: destination.mainImage,
          touristType: ['Wildlife Enthusiasts', 'Adventure Travelers', 'Honeymooners', 'Families'],
          includesAttraction: destination.activities.map((activity) => ({
            '@type': 'TouristAttraction',
            name: activity,
          })),
        }}
      />

      <PageHero
        lang={lang}
        eyebrow={destination.region}
        title={destination.name}
        subtitle={destination.summary}
        image={destination.mainImage}
        breadcrumbs={[
          { label: 'Destinations', path: '/destinations' },
          { label: destination.name },
        ]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h2 className="editorial-heading-md text-forest-950">
                About {destination.name}
              </h2>
              <p className="text-base leading-relaxed text-charcoal-600">
                {destination.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-forest-950">Signature Activities</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 border border-ivory-300 bg-ivory-50 p-4 text-sm text-charcoal-700"
                  >
                    <Check className="h-4 w-4 text-gold-600 mt-0.5 shrink-0" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="border border-ivory-300 bg-ivory-50 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widecaps text-gold-600">
                <Calendar className="h-4 w-4" />
                Best Time to Visit
              </div>
              <p className="text-sm leading-relaxed text-charcoal-600">
                {destination.bestTimeToVisit}
              </p>
            </div>
            <div className="border border-ivory-300 bg-ivory-50 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widecaps text-gold-600">
                <Plane className="h-4 w-4" />
                Getting There
              </div>
              <p className="text-sm leading-relaxed text-charcoal-600">
                {destination.gettingThere}
              </p>
            </div>
            <Button asChild variant="primary" size="lg" className="w-full">
              <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                Include {destination.name} in My Trip
              </Link>
            </Button>
          </aside>
        </div>
      </EditorialSection>

      {relatedTours.length > 0 && (
        <EditorialSection
          tone="cream"
          eyebrow="Related Itineraries"
          title={`Sample Journeys Featuring ${destination.name}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedTours.map((tour) => (
              <TourCard
                key={tour.id}
                lang={lang}
                tour={{
                  slug: tour.slug,
                  title: tour.title,
                  category: tour.categoryLabel,
                  destination: tour.destination,
                  days: tour.days,
                  nights: tour.nights,
                  shortDescription: tour.shortDescription,
                  coverImage: tour.coverImage,
                  price: tour.price,
                  currency: tour.currency,
                  pricingBasis: tour.pricingBasis,
                  isDemo: tour.isDemo,
                }}
              />
            ))}
          </div>
        </EditorialSection>
      )}
    </>
  );
}
