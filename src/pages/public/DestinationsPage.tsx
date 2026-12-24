import { useOutletContext } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { DestinationCard } from '@/components/marketing/DestinationCard';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicDestinations } from '@/hooks/usePublicContent';

export function DestinationsPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: destData } = usePublicDestinations(lang);
  const { data: page } = usePageContent('destinations');
  const destinations = destData?.destinations ?? [];

  return (
    <>
      <SeoHead
        title="Destinations"
        description="Explore Zanzibar, Serengeti National Park, Ngorongoro Crater, Mount Kilimanjaro, and Tanzania’s premier travel regions."
        lang={lang}
        canonicalPath="/destinations"
      />

      <PageHero
        lang={lang}
        eyebrow="Tanzania & The Spice Islands"
        title={page?.hero_title || 'Destinations'}
        subtitle={
          page?.hero_subtitle ||
          'Discover the national parks, volcanic highlands, and Indian Ocean islands that shape every Bunda Missionary Tours journey.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Destinations' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              lang={lang}
              destination={{
                slug: dest.slug,
                name: dest.name,
                region: dest.region,
                summary: dest.summary,
                image: dest.mainImage,
              }}
            />
          ))}
        </div>
      </EditorialSection>
    </>
  );
}
