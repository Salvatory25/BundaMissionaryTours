import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';

interface PlaceholderRoutePageProps {
  title: string;
  canonicalPath: string;
}

export function PlaceholderRoutePage({ title, canonicalPath }: PlaceholderRoutePageProps) {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();

  return (
    <>
      <SeoHead
        title={title}
        description={`${title} — Bunda Missionary Tours, Zanzibar, Tanzania.`}
        lang={lang}
        canonicalPath={canonicalPath}
      />
      <EditorialSection
        eyebrow="Bunda Missionary Tours"
        title={title}
        subtitle="This route is registered and scheduled for full implementation in the upcoming phase."
      >
        <Button asChild variant="outline">
          <Link to={buildLocalizedPath(lang, '/')}>
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </Button>
      </EditorialSection>
    </>
  );
}
