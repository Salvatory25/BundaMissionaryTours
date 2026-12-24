import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, MapPin, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicSiteSettings } from '@/hooks/usePublicContent';

export function AboutPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: settings } = usePublicSiteSettings();
  const { data: page } = usePageContent('about');

  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about Bunda Missionary Tours, a Zanzibar-based Tanzania safari and travel planning company."
        lang={lang}
        canonicalPath="/about"
      />

      <PageHero
        lang={lang}
        eyebrow="Who We Are"
        title={page?.hero_title || 'Bunda Missionary Tours'}
        subtitle={
          page?.hero_subtitle ||
          'Grounded in Zanzibar, Tanzania — creating thoughtful safari, island, mountain, and cultural journeys for international travelers.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="demo">Editable via Admin Page Manager</Badge>
            <h2 className="editorial-heading-lg text-forest-950">
              {page?.story_heading || 'Authentic East African Travel Planned from Zanzibar'}
            </h2>
            <div className="editorial-divider" />
            {page?.story_body || settings?.about_story ? (
              <p className="text-base leading-relaxed text-charcoal-600 whitespace-pre-line">
                {page?.story_body || settings?.about_story}
              </p>
            ) : (
              <>
                <p className="text-base leading-relaxed text-charcoal-600">
                  Bunda Missionary Tours is a tourism and safari company based in Zanzibar, Tanzania.
                  We specialize in helping couples, families, solo explorers, and private groups
                  experience the natural beauty and cultural richness of Tanzania with clarity and
                  personal care.
                </p>
                <p className="text-base leading-relaxed text-charcoal-600">
                  Our planning approach prioritizes unhurried itineraries, transparent itemized
                  quotations, and dependable local coordination across both Zanzibar and mainland
                  Tanzania’s national parks.
                </p>
              </>
            )}
            <div className="border-l-2 border-gold-400 pl-5 py-1 text-sm text-charcoal-500">
              Company founding story, leadership biographies, and verified local registrations can
              be added directly through the Administration Dashboard once supplied by Bunda
              Missionary Tours.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 bg-ivory-200/70 border border-ivory-300 p-8">
            <h3 className="font-serif text-2xl text-forest-950">How We Work</h3>
            <ul className="space-y-4 text-sm text-charcoal-600">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <span>
                  <strong className="text-forest-950">Zanzibar Home Base:</strong> Direct on-the-ground
                  presence in Zanzibar with coordinated mainland safari logistics.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Compass className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <span>
                  <strong className="text-forest-950">Custom Itineraries:</strong> Every route is
                  tailored to your season, travel pace, and accommodation preferences.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <span>
                  <strong className="text-forest-950">Clear Proposals:</strong> Written, versioned
                  quotations detailing inclusions, exclusions, and payment schedules.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Globe2 className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <span>
                  <strong className="text-forest-950">International Travelers:</strong> Multilingual
                  website experience in English, French, and German.
                </span>
              </li>
            </ul>
            <div className="pt-4">
              <Button asChild variant="primary" className="w-full">
                <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                  Plan Your Journey With Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </EditorialSection>
    </>
  );
}
