import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicArticles, type LiveArticle } from '@/hooks/usePublicContent';

export function JournalPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: articlesData } = usePublicArticles(lang);
  const { data: page } = usePageContent('journal');
  const articles = articlesData?.articles ?? [];
  const [activeArticle, setActiveArticle] = useState<LiveArticle | null>(null);

  return (
    <>
      <SeoHead
        title="Travel Journal"
        description="Travel guides, seasonal wildlife insights, and Zanzibar planning notes from Bunda Missionary Tours."
        lang={lang}
        canonicalPath="/journal"
      />

      <PageHero
        lang={lang}
        eyebrow="Field Notes & Planning Guides"
        title={page?.hero_title || 'Travel Journal'}
        subtitle={
          page?.hero_subtitle ||
          'Thoughtful insights on Tanzania’s seasons, wildlife corridors, and Zanzibar coastal travel.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Travel Journal' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group border border-ivory-300 bg-ivory-50 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-forest-950">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col space-y-4">
                <div className="flex items-center justify-between text-xs text-charcoal-400">
                  <Badge variant="gold">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-2xl text-forest-950">{article.title}</h2>
                <p className="text-sm leading-relaxed text-charcoal-600 flex-1">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widecaps text-forest-800 hover:text-gold-600 pt-2"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <Dialog open={Boolean(activeArticle)} onOpenChange={(open) => !open && setActiveArticle(null)}>
          <DialogContent className="max-w-3xl">
            {activeArticle && (
              <>
                <DialogHeader>
                  <p className="eyebrow">{activeArticle.category}</p>
                  <DialogTitle className="text-3xl">{activeArticle.title}</DialogTitle>
                </DialogHeader>
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.title}
                  className="w-full aspect-[16/9] object-cover my-2"
                />
                <div className="space-y-4 text-sm leading-relaxed text-charcoal-700">
                  {activeArticle.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </EditorialSection>
    </>
  );
}
