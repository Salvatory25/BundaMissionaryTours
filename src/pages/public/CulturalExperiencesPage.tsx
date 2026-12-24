import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent } from '@/hooks/usePublicContent';

export function CulturalExperiencesPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: page } = usePageContent('cultural');

  const experiences = [
    {
      title: 'Swahili Heritage in Stone Town',
      region: 'Zanzibar',
      description:
        'Explore centuries of maritime architecture, carved wooden doors, local craft markets, and coastal Swahili culinary traditions.',
    },
    {
      title: 'Zanzibar Spice & Village Life',
      region: 'Rural Zanzibar',
      description:
        'Visit community spice farms to see how cloves, cinnamon, cardamom, and tropical fruits are cultivated and harvested.',
    },
    {
      title: 'Northern Tanzania Cultural Encounters',
      region: 'Mainland Tanzania',
      description:
        'Respectful, locally guided visits arranged alongside your mainland safari to learn about traditional pastoral and agricultural heritage.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Cultural Experiences"
        description="Authentic, respectful Swahili and Tanzanian cultural experiences in Zanzibar and mainland Tanzania."
        lang={lang}
        canonicalPath="/cultural-experiences"
      />

      <PageHero
        lang={lang}
        eyebrow="Living Heritage"
        title={page?.hero_title || 'Cultural Experiences'}
        subtitle={
          page?.hero_subtitle ||
          'Meaningful, respectful encounters with Zanzibar’s Swahili heritage and Tanzania’s local communities.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Cultural Experiences' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((item) => (
            <div key={item.title} className="border border-ivory-300 bg-ivory-50 p-8 space-y-3">
              <p className="eyebrow">{item.region}</p>
              <h3 className="font-serif text-2xl text-forest-950">{item.title}</h3>
              <p className="text-sm leading-relaxed text-charcoal-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button asChild variant="primary" size="lg">
            <Link to={buildLocalizedPath(lang, '/tailor-made')}>
              Add Cultural Experiences to Your Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </EditorialSection>
    </>
  );
}
