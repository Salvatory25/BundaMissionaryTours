import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { buildFaqSchema, SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicFaqs } from '@/hooks/usePublicContent';

export function FaqPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: faqsData } = usePublicFaqs(lang);
  const { data: page } = usePageContent('faq');
  const faqs = faqsData?.faqs ?? [];

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions — Tanzania Safaris & Zanzibar"
        description="Answers to common questions about booking Tanzania safaris, Zanzibar holidays, Mount Kilimanjaro treks, quotations, and travel preparation."
        lang={lang}
        canonicalPath="/faq"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ' },
        ]}
        structuredData={buildFaqSchema(faqs) ?? undefined}
      />

      <PageHero
        lang={lang}
        eyebrow="Traveler Answers"
        title={page?.hero_title || 'Frequently Asked Questions'}
        subtitle={
          page?.hero_subtitle ||
          'Clear answers on planning, quotations, travel logistics, and customizing your Tanzania experience.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <EditorialSection tone="ivory">
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="border-t border-ivory-300">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 border border-ivory-300 bg-ivory-200/60 p-8 text-center space-y-4">
            <h3 className="font-serif text-2xl text-forest-950">Still Have Questions?</h3>
            <p className="text-sm text-charcoal-600">
              Our Zanzibar team is happy to answer any specific questions about dates, parks, or
              family logistics.
            </p>
            <Button asChild variant="primary">
              <Link to={buildLocalizedPath(lang, '/contact')}>
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </EditorialSection>
    </>
  );
}
