import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CreditCard,
  HeartPulse,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent } from '@/hooks/usePublicContent';

export function TravelInfoPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: page } = usePageContent('travel-info');

  const sections = [
    {
      icon: Calendar,
      title: 'When to Visit',
      body: 'June to October offers dry skies and classic wildlife viewing across northern parks and Zanzibar. December to February brings warm coastal weather and southern Serengeti calving. March to May is the quieter green season.',
    },
    {
      icon: ShieldCheck,
      title: 'Visas & Entry Requirements',
      body: 'Most international visitors require a Tanzanian e-Visa (available online before travel) and a passport valid for at least 6 months beyond arrival. Always check current Zanzibar inbound travel insurance rules prior to departure.',
    },
    {
      icon: HeartPulse,
      title: 'Health & Vaccinations',
      body: 'Consult your travel clinic 6–8 weeks before departure regarding routine vaccinations, malaria prophylaxis, and yellow fever certificate requirements if arriving from or transiting through an endemic country.',
    },
    {
      icon: Briefcase,
      title: 'Packing Essentials',
      body: 'Soft-sided duffel bags (15 kg limit is common on regional bush flights), neutral breathable layers for safari drives, a warm fleece for Ngorongoro mornings, modest light fabrics for Stone Town, and reef-safe sunscreen.',
    },
    {
      icon: CreditCard,
      title: 'Currency & Payments',
      body: 'Tanzanian Shilling (TZS) is the local currency; US Dollars (clean bills printed after 2009) and Euros are widely accepted in tourism. Credit cards are accepted at larger hotels and lodges.',
    },
    {
      icon: Plane,
      title: 'Getting Around',
      body: 'International hubs include Zanzibar (ZNZ), Kilimanjaro (JRO), and Dar es Salaam (DAR). Domestic flights link Serengeti airstrips, Arusha, and Zanzibar efficiently.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Travel Information"
        description="Practical Tanzania and Zanzibar travel guide: seasons, visas, packing, health, currency, and domestic flights."
        lang={lang}
        canonicalPath="/travel-info"
      />

      <PageHero
        lang={lang}
        eyebrow="Practical Preparation"
        title={page?.hero_title || 'Travel Information'}
        subtitle={
          page?.hero_subtitle ||
          'Essential planning guidance to help you prepare smoothly for Tanzania and Zanzibar.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Travel Information' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-ivory-300 bg-ivory-50 p-7 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center bg-forest-800 text-gold-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl text-forest-950">{item.title}</h2>
                <p className="text-sm leading-relaxed text-charcoal-600">{item.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Button asChild variant="primary" size="lg">
            <Link to={buildLocalizedPath(lang, '/faq')}>
              Read Frequently Asked Questions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </EditorialSection>
    </>
  );
}
