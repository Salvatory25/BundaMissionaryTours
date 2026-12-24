import { useOutletContext } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Badge } from '@/components/ui/badge';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent } from '@/hooks/usePublicContent';

export function TermsPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: page } = usePageContent('terms');

  return (
    <>
      <SeoHead
        title="Terms and Conditions"
        description="Booking terms and conditions for Bunda Missionary Tours, Zanzibar, Tanzania."
        lang={lang}
        canonicalPath="/terms-and-conditions"
      />

      <PageHero
        lang={lang}
        eyebrow="Legal"
        title={page?.hero_title || 'Terms and Conditions'}
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Terms and Conditions' }]}
      />

      <EditorialSection tone="ivory">
        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-charcoal-700">
          <Badge variant="demo">Editable in Admin → All Website Pages</Badge>
          <h2 className="font-serif text-2xl text-forest-950">1. Booking Requests &amp; Confirmations</h2>
          <p className="whitespace-pre-line">
            {page?.body_text ||
              'Submitting a tour booking request or custom inquiry does not automatically confirm a reservation. A trip is confirmed only after Bunda Missionary Tours verifies accommodation and permit availability and issues written booking confirmation in accordance with the agreed quotation.'}
          </p>
          <h2 className="font-serif text-2xl text-forest-950 pt-2">2. Quotations & Currencies</h2>
          <p>
            Quotations specify itemized inclusions, exclusions, currency (USD, EUR, or TZS),
            validity dates, deposit requirements, and balance due dates.
          </p>
          <h2 className="font-serif text-2xl text-forest-950 pt-2">3. Travel Insurance</h2>
          <p>
            Comprehensive international travel, medical, and evacuation insurance (including
            high-altitude coverage for Kilimanjaro climbs) is strongly recommended for all
            travelers.
          </p>
        </div>
      </EditorialSection>
    </>
  );
}
