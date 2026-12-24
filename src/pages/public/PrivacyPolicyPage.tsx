import { useOutletContext } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Badge } from '@/components/ui/badge';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent } from '@/hooks/usePublicContent';

export function PrivacyPolicyPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: page } = usePageContent('privacy');

  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy for Bunda Missionary Tours, Zanzibar, Tanzania."
        lang={lang}
        canonicalPath="/privacy-policy"
      />

      <PageHero
        lang={lang}
        eyebrow="Legal"
        title={page?.hero_title || 'Privacy Policy'}
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <EditorialSection tone="ivory">
        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-charcoal-700">
          <Badge variant="demo">Editable in Admin → All Website Pages</Badge>
          <p className="whitespace-pre-line">
            {page?.body_text ||
              'Bunda Missionary Tours (Zanzibar, Tanzania) respects your privacy and handles personal traveler data solely for responding to inquiries, preparing travel quotations, coordinating national park permits and hotel reservations, and providing customer support.'}
          </p>
          <h2 className="font-serif text-2xl text-forest-950 pt-2">Information We Collect</h2>
          <p>
            When you submit an inquiry or booking request, we collect contact information (name,
            email, phone/WhatsApp, country), travel preferences, and — when booking — nationality
            and traveler details required by Tanzanian national park and accommodation authorities.
          </p>
          <h2 className="font-serif text-2xl text-forest-950 pt-2">Data Protection & Access</h2>
          <p>
            Customer records are protected by role-based access controls and row-level security.
            We do not sell traveler information to third parties.
          </p>
        </div>
      </EditorialSection>
    </>
  );
}
