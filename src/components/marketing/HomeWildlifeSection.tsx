import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/marketing/ScrollReveal';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type WildlifeCategory = 'big-five' | 'predators' | 'plains' | 'marine';

const WILDLIFE_TABS: { id: WildlifeCategory; label: string }[] = [
  { id: 'big-five', label: 'Big Five' },
  { id: 'predators', label: 'Predators' },
  { id: 'plains', label: 'Plains Game' },
  { id: 'marine', label: 'Zanzibar & Marine' },
];

const WILDLIFE_DATA: Record<
  WildlifeCategory,
  { name: string; swahili: string; image: string }[]
> = {
  'big-five': [
    {
      name: 'Lion',
      swahili: 'Simba',
      image:
        'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Leopard',
      swahili: 'Chui',
      image:
        'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'African Elephant',
      swahili: 'Tembo',
      image:
        'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Cape Buffalo',
      swahili: 'Nyati',
      image:
        'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Black Rhino',
      swahili: 'Kifaru',
      image:
        'https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=900&q=80',
    },
  ],
  predators: [
    {
      name: 'Cheetah',
      swahili: 'Duma',
      image:
        'https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Lion',
      swahili: 'Simba',
      image:
        'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Leopard',
      swahili: 'Chui',
      image:
        'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=80',
    },
  ],
  plains: [
    {
      name: 'Plains Zebra',
      swahili: 'Punda Milia',
      image:
        'https://images.unsplash.com/photo-1526319238109-524eecb9b913?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Masai Giraffe',
      swahili: 'Twiga',
      image:
        'https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Wildebeest',
      swahili: 'Nyumbu',
      image:
        'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=80',
    },
  ],
  marine: [
    {
      name: 'Indian Ocean Coral Reefs',
      swahili: 'Matumbawe',
      image:
        'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=900&q=80',
    },
    {
      name: 'Zanzibar Coastal Waters',
      swahili: 'Bahari ya Hindi',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    },
  ],
};

export function HomeWildlifeSection({
  lang,
  pageImages,
}: {
  lang: SupportedLanguage;
  pageImages?: Record<string, string>;
}) {
  const [activeTab, setActiveTab] = useState<WildlifeCategory>('big-five');

  const resolveImage = (key: string | undefined, fallback: string) => {
    if (!key || !pageImages || pageImages[key] === undefined) return fallback;
    return pageImages[key];
  };

  const keyByName: Record<string, string> = {
    Lion: 'wildlife_lion_image',
    Leopard: 'wildlife_leopard_image',
    'African Elephant': 'wildlife_elephant_image',
    'Cape Buffalo': 'wildlife_buffalo_image',
    'Black Rhino': 'wildlife_rhino_image',
  };

  const animals = WILDLIFE_DATA[activeTab]
    .map((animal) => ({
      ...animal,
      image: resolveImage(keyByName[animal.name], animal.image),
    }))
    .filter((animal) => Boolean(animal.image));

  return (
    <section className="bg-ivory py-14 lg:py-28">
      <div className="container">
        <ScrollReveal className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <h2 className="editorial-heading-lg text-gold-600">Who You Might Meet</h2>
          <p className="script-subtitle">The cast of Tanzania’s parks &amp; coast</p>
        </ScrollReveal>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 border-b border-ivory-300/80 pb-3">
          {WILDLIFE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'pb-2 text-[11px] font-bold uppercase tracking-editorial border-b-2 transition-colors',
                activeTab === tab.id
                  ? 'border-gold-400 text-charcoal-900'
                  : 'border-transparent text-charcoal-400 hover:text-charcoal-700'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile Horizontal Swipe Carousel -> Desktop Centered Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap sm:justify-center sm:gap-6 sm:overflow-visible"
        >
          {animals.map((animal) => (
            <Link
              key={`${activeTab}-${animal.name}`}
              to={buildLocalizedPath(lang, '/destinations')}
              className="group min-w-[74vw] sm:min-w-0 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm snap-start bg-white border border-ivory-300 overflow-hidden shadow-xs hover:border-gold-400 transition-colors shrink-0"
            >
              <div className="aspect-[16/10] overflow-hidden bg-espresso-900">
                <img
                  src={animal.image}
                  alt={`${animal.name} (${animal.swahili})`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-widecaps text-charcoal-900">
                  {animal.name}{' '}
                  <span className="text-gold-600 font-semibold ml-1">{animal.swahili}</span>
                </p>
                <ArrowRight className="h-3.5 w-3.5 text-gold-500 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </motion.div>

        <p className="text-center text-xs text-charcoal-500 mt-10">
          Discover where each species lives and the best months to visit in our{' '}
          <Link
            to={buildLocalizedPath(lang, '/travel-info')}
            className="font-semibold uppercase tracking-widecaps text-gold-600 underline underline-offset-4 hover:text-olive-700"
          >
            Tanzania Travel Guide
          </Link>
        </p>
      </div>
    </section>
  );
}
