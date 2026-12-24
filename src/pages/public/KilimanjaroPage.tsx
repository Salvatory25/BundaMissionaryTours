import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Mountain } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { TourCard } from '@/components/marketing/TourCard';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicTours } from '@/hooks/usePublicContent';

export function KilimanjaroPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: toursData } = usePublicTours(lang);
  const { data: page } = usePageContent('kilimanjaro');
  const treks = (toursData?.tours ?? []).filter((t) => t.categorySlug === 'mountain-trekking');

  const routes = [
    {
      name: 'Lemosho Route (7–8 Days)',
      summary: 'Scenic western approach with gradual acclimatization across the Shira Plateau.',
    },
    {
      name: 'Machame Route (6–7 Days)',
      summary: 'Classic southern circuit passing rainforest, Lava Tower, and the Barranco Wall.',
    },
    {
      name: 'Rongai Route (6–7 Days)',
      summary: 'Quieter northern approach near the Kenyan border with drier trail conditions.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Kilimanjaro Trekking"
        description="Guided Mount Kilimanjaro trekking itineraries — Lemosho, Machame, and Rongai routes — arranged by Bunda Missionary Tours."
        lang={lang}
        canonicalPath="/kilimanjaro"
      />

      <PageHero
        lang={lang}
        eyebrow="5,895 Meters · Uhuru Peak"
        title={page?.hero_title || 'Kilimanjaro Trekking'}
        subtitle={
          page?.hero_subtitle ||
          'Ascend Africa’s highest mountain with thoughtful acclimatization profiles and optional post-climb recovery in Zanzibar.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Kilimanjaro Trekking' }]}
      />

      <EditorialSection
        tone="ivory"
        eyebrow="Climbing Routes"
        title="Choosing Your Path to the Roof of Africa"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {routes.map((route) => (
            <div key={route.name} className="border border-ivory-300 bg-ivory-50 p-7 space-y-3">
              <Mountain className="h-5 w-5 text-gold-600" />
              <h3 className="font-serif text-2xl text-forest-950">{route.name}</h3>
              <p className="text-sm leading-relaxed text-charcoal-600">{route.summary}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {treks.map((tour) => (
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
              Request a Kilimanjaro Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </EditorialSection>
    </>
  );
}
