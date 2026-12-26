import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { TourCard } from '@/components/marketing/TourCard';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicTours } from '@/hooks/usePublicContent';

export function ZanzibarPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: toursData } = usePublicTours(lang);
  const { data: page } = usePageContent('zanzibar');
  const zanzibarTours = (toursData?.tours ?? []).filter(
    (t) =>
      t.categorySlug === 'zanzibar-holidays' ||
      t.categorySlug === 'zanzibar-excursions' ||
      t.categorySlug === 'safari-zanzibar' ||
      t.categorySlug === 'beach-holidays'
  );

  const islandHighlights = [
    {
      title: 'Stone Town Heritage',
      text: 'Walk carved wooden doorways, coral-stone lanes, historic spice markets, and waterfront promenades with a knowledgeable local guide.',
    },
    {
      title: 'Spice Plantations',
      text: 'Discover Zanzibar’s famed cloves, cinnamon, vanilla, nutmeg, and tropical fruits on a sensory rural plantation tour.',
    },
    {
      title: 'Indian Ocean Escapes',
      text: 'Pair calm turquoise beaches in Nungwi, Kendwa, or Paje with traditional wooden dhow sunset sails and reef snorkeling.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Zanzibar Experiences"
        description="Zanzibar beach holidays, Stone Town heritage walks, spice tours, and Safari & Zanzibar packages planned by our team in Arusha, Tanzania."
        lang={lang}
        canonicalPath="/zanzibar"
      />

      <PageHero
        lang={lang}
        eyebrow="Our Home Island"
        title={page?.hero_title || 'Zanzibar Experiences'}
        subtitle={
          page?.hero_subtitle ||
          'From Stone Town’s living Swahili heritage to tranquil Indian Ocean beaches — curated by our team in Arusha, Tanzania.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Zanzibar Experiences' }]}
      />

      <EditorialSection
        tone="ivory"
        eyebrow="Island Highlights"
        title="The Rhythm of the Spice Island"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {islandHighlights.map((item) => (
            <div key={item.title} className="border border-ivory-300 bg-ivory-50 p-7 space-y-3">
              <h3 className="font-serif text-2xl text-forest-950">{item.title}</h3>
              <p className="text-sm leading-relaxed text-charcoal-600">{item.text}</p>
            </div>
          ))}
        </div>
      </EditorialSection>

      <EditorialSection
        tone="cream"
        eyebrow="Sample Island & Combination Packages"
        title="Zanzibar & Bush-to-Beach Journeys"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {zanzibarTours.map((tour) => (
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
        <div className="mt-12 text-center">
          <Button asChild variant="primary" size="lg">
            <Link to={buildLocalizedPath(lang, '/tailor-made')}>
              Plan Your Zanzibar Escape
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </EditorialSection>
    </>
  );
}
