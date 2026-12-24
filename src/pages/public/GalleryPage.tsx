import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicMedia } from '@/hooks/usePublicContent';
import { cn } from '@/lib/utils';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Wildlife',
    title: 'Serengeti Savannah Dawn',
    note: 'Supplementary licensed photography — replace with original Bunda photos via Media Library.',
    src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'g2',
    category: 'Zanzibar',
    title: 'Zanzibar Turquoise Coast',
    note: 'Supplementary licensed photography — replace with original Bunda photos via Media Library.',
    src: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'g3',
    category: 'Wildlife',
    title: 'Ngorongoro Highlands & Plains',
    note: 'Supplementary licensed photography — replace with original Bunda photos via Media Library.',
    src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'g4',
    category: 'Kilimanjaro',
    title: 'Mount Kilimanjaro Summit Ridge',
    note: 'Supplementary licensed photography — replace with original Bunda photos via Media Library.',
    src: 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'g5',
    category: 'Wildlife',
    title: 'Acacia Horizons at Sunset',
    note: 'Supplementary licensed photography — replace with original Bunda photos via Media Library.',
    src: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1400&q=80',
  },
];

export function GalleryPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const [filter, setFilter] = useState<string>('All');
  const { data: mediaData } = usePublicMedia();
  const { data: page } = usePageContent('gallery');
  const galleryList = mediaData?.isLive && mediaData.items.length > 0 ? mediaData.items : GALLERY_ITEMS;
  const [selected, setSelected] = useState<(typeof galleryList)[number] | null>(null);

  const categories = ['All', ...Array.from(new Set(galleryList.map((i) => i.category)))];
  const items = filter === 'All' ? galleryList : galleryList.filter((i) => i.category === filter);

  return (
    <>
      <SeoHead
        title="Gallery"
        description="Photography showcasing Tanzania’s national parks, Zanzibar beaches, and Mount Kilimanjaro."
        lang={lang}
        canonicalPath="/gallery"
      />

      <PageHero
        lang={lang}
        eyebrow="Visual Archive"
        title={page?.hero_title || 'Travel Gallery'}
        subtitle={
          page?.hero_subtitle ||
          'Landscapes and moments across Zanzibar and mainland Tanzania.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <EditorialSection tone="ivory">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-ivory-300">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  'px-4 py-2 text-xs font-medium uppercase tracking-widecaps border transition-colors',
                  filter === cat
                    ? 'border-forest-800 bg-forest-800 text-ivory'
                    : 'border-ivory-300 bg-ivory-50 text-charcoal-600 hover:border-forest-700'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          {!mediaData?.isLive && <Badge variant="demo">Supplementary Travel Imagery</Badge>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative aspect-[4/3] overflow-hidden bg-forest-950 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 editorial-image-overlay opacity-75" />
              <div className="absolute bottom-4 left-4 right-4 text-ivory">
                <p className="text-[10px] uppercase tracking-editorial text-gold-300">
                  {item.category}
                </p>
                <p className="font-serif text-xl">{item.title}</p>
              </div>
            </button>
          ))}
        </div>

        <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
          <DialogContent className="max-w-4xl">
            {selected && (
              <>
                <DialogHeader>
                  <DialogTitle>{selected.title}</DialogTitle>
                </DialogHeader>
                <div className="overflow-hidden bg-forest-950">
                  <img
                    src={selected.src}
                    alt={selected.title}
                    className="w-full max-h-[65vh] object-cover"
                  />
                </div>
                <p className="text-xs text-charcoal-500">{selected.note}</p>
              </>
            )}
          </DialogContent>
        </Dialog>
      </EditorialSection>
    </>
  );
}
