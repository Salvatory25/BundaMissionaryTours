import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BrushEdgeDivider } from '@/components/marketing/BrushEdgeDivider';
import { WavyUnderline } from '@/components/marketing/WavyUnderline';
import { TourCard } from '@/components/marketing/TourCard';
import { ScrollReveal, StaggerGroup, StaggerItem } from '@/components/marketing/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SeoHead } from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicSiteSettings, usePublicTours } from '@/hooks/usePublicContent';
import { cn } from '@/lib/utils';

const CHAPTER_PILLS = [
  { id: 'all', label: 'Every Chapter' },
  { id: 'wildlife-safaris', label: 'The Plains' },
  { id: 'safari-zanzibar', label: 'Bush & Beach' },
  { id: 'zanzibar-holidays', label: 'The Island' },
  { id: 'mountain-trekking', label: 'The Mountain' },
  { id: 'cultural-experiences', label: 'Culture' },
] as const;

const PLACE_FILTERS = [
  'Serengeti',
  'Ngorongoro',
  'Tarangire',
  'Lake Manyara',
  'Kilimanjaro',
  'Zanzibar',
] as const;

const INDEX_PLACES = [
  { key: 'Serengeti', heading: 'SERENGETI' },
  { key: 'Ngorongoro', heading: 'NGORONGORO' },
  { key: 'Tarangire', heading: 'TARANGIRE' },
  { key: 'Zanzibar', heading: 'ZANZIBAR' },
  { key: 'Kilimanjaro', heading: 'KILIMANJARO' },
  { key: 'Lake', heading: 'LAKES & CULTURE' },
] as const;

export function SafarisPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: toursData } = usePublicTours(lang);
  const { data: page } = usePageContent('safaris');
  const { data: settings } = usePublicSiteSettings();
  const allTours = toursData?.tours ?? [];

  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlaces, setSelectedPlaces] = useState<string[]>([]);
  const [maxDays, setMaxDays] = useState<number>(14);
  const [maxPrice, setMaxPrice] = useState<number>(6500);

  const togglePlace = (place: string) => {
    setSelectedPlaces((prev) =>
      prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place]
    );
  };

  const resetFilters = () => {
    setSelectedChapter('all');
    setSearchTerm('');
    setSelectedPlaces([]);
    setMaxDays(14);
    setMaxPrice(6500);
  };

  const filteredTours = useMemo(() => {
    return allTours.filter((tour) => {
      if (selectedChapter !== 'all' && tour.categorySlug !== selectedChapter) return false;
      if (tour.days > maxDays) return false;
      if (tour.price !== null && tour.price > maxPrice) return false;

      if (searchTerm.trim()) {
        const hay = `${tour.title} ${tour.destination} ${tour.categoryLabel} ${tour.shortDescription}`.toLowerCase();
        if (!hay.includes(searchTerm.trim().toLowerCase())) return false;
      }

      if (selectedPlaces.length > 0) {
        const placeHay = `${tour.title} ${tour.destination}`.toLowerCase();
        const matchesAny = selectedPlaces.some((p) => placeHay.includes(p.toLowerCase()));
        if (!matchesAny) return false;
      }

      return true;
    });
  }, [allTours, selectedChapter, searchTerm, selectedPlaces, maxDays, maxPrice]);

  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Bunda Missionary Tours, I would like to design a custom Tanzania & Zanzibar itinerary.'
      )}`
    : buildLocalizedPath(lang, '/contact');

  return (
    <>
      <SeoHead
        title="All Journeys & Safari Experiences"
        description="Browse all Tanzania wildlife safaris, Zanzibar holidays, Kilimanjaro climbs, and Bush-to-Beach journeys crafted in Zanzibar by Bunda Missionary Tours."
        lang={lang}
        canonicalPath="/safaris"
      />

      {/* 1. Magazine Hero with Pinned Custom-Journey Note Card */}
      <section className="relative bg-espresso-900 text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: `url("${
              page?.hero_image ||
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1900&q=80'
            }")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />

        <div className="container relative z-10 py-16 sm:py-24 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <Breadcrumbs lang={lang} items={[{ label: 'All Journeys' }]} light />
              <div className="space-y-1">
                <h1 className="editorial-heading-xl text-white">
                  {page?.hero_title || 'ALL JOURNEYS'}
                </h1>
                <div className="inline-block">
                  <p className="font-script text-3xl sm:text-5xl text-gold-300">
                    Every route, crafted from Zanzibar
                  </p>
                  <WavyUnderline immediate delay={0.35} className="h-3.5 sm:h-4 max-w-[300px]" />
                </div>
              </div>
              <p className="max-w-xl text-sm sm:text-base text-ivory-200/90 leading-relaxed">
                {page?.hero_subtitle ||
                  'Wildlife safaris, Kilimanjaro climbs, and Zanzibar escapes. Every itinerary here is a starting point we can tailor around your dates.'}
              </p>

              {/* Quick Chapter Filter Pills */}
              <div className="flex flex-wrap gap-2 pt-3">
                {CHAPTER_PILLS.map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setSelectedChapter(pill.id)}
                    className={cn(
                      'px-4 py-2 text-[11px] font-bold uppercase tracking-widecaps border transition-colors',
                      selectedChapter === pill.id
                        ? 'bg-white text-charcoal-900 border-white'
                        : 'border-white/45 bg-black/25 text-white hover:border-gold-300'
                    )}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tactile Pinned Note Card */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="relative bg-ivory-100 text-charcoal p-6 sm:p-7 max-w-xs w-full shadow-2xl border-t-2 border-olive-700 lg:-rotate-1 space-y-3">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-gold-400 shadow"
                />
                <p className="font-script text-2xl text-charcoal-900">
                  Don’t see your exact route?
                </p>
                <p className="text-xs leading-relaxed text-charcoal-600">
                  Every journey here is a first draft. Share your wish list and our Zanzibar team
                  will tailor a private itinerary for you.
                </p>
                <Button
                  asChild
                  variant="gold"
                  size="sm"
                  className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-bold"
                >
                  <Link to={buildLocalizedPath(lang, '/tailor-made')}>Design My Journey</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <BrushEdgeDivider fill="#F7F3EB" />
      </section>

      {/* 2. Left Sticky Filter Sidebar + 2-Column Editorial Journey Cards */}
      <section className="bg-ivory-100 py-14 lg:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Filter Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 bg-white border border-ivory-300 p-6 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-ivory-200 pb-3">
                <p className="text-[11px] font-bold uppercase tracking-editorial text-olive-700 inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Find Your Journey
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[10px] font-semibold uppercase tracking-widecaps text-gold-600 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Keyword Search */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-editorial text-charcoal-500">
                  Search a Park or Route
                </p>
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Serengeti, Zanzibar, Honeymoon..."
                    className="pl-8 h-9 text-xs"
                  />
                </div>
              </div>

              {/* Places Checkboxes */}
              <div className="space-y-2.5 border-t border-ivory-200 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-editorial text-charcoal-500">
                  Places on the Way
                </p>
                <div className="space-y-2">
                  {PLACE_FILTERS.map((place) => (
                    <label
                      key={place}
                      className="flex items-center gap-2.5 text-xs text-charcoal-700 cursor-pointer hover:text-olive-700"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPlaces.includes(place)}
                        onChange={() => togglePlace(place)}
                        className="accent-olive-700 h-3.5 w-3.5"
                      />
                      <span>{place}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Length in Days Slider */}
              <div className="space-y-2 border-t border-ivory-200 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-charcoal-500">
                    Length in Days
                  </span>
                  <span className="font-bold text-olive-700">Up to {maxDays} days</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={14}
                  value={maxDays}
                  onChange={(e) => setMaxDays(Number(e.target.value))}
                  className="w-full accent-olive-700"
                />
              </div>

              {/* Price per Person Slider */}
              <div className="space-y-2 border-t border-ivory-200 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-editorial text-charcoal-500">
                    Price per Person
                  </span>
                  <span className="font-bold text-olive-700">
                    Up to ${maxPrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={1500}
                  max={6500}
                  step={250}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-olive-700"
                />
              </div>
            </aside>

            {/* Right Results Grid */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="flex items-center justify-between text-xs text-charcoal-500">
                <p>
                  Showing <strong className="text-charcoal-900">{filteredTours.length}</strong>{' '}
                  {filteredTours.length === 1 ? 'journey' : 'journeys'}
                </p>
              </div>

              {filteredTours.length === 0 ? (
                <div className="bg-white border border-ivory-300 p-10 text-center space-y-4">
                  <p className="font-serif text-2xl text-charcoal-900">
                    No journeys match those exact filters
                  </p>
                  <p className="text-sm text-charcoal-500">
                    Reset the filters or tell us what you have in mind and we will tailor a custom route.
                  </p>
                  <div className="flex justify-center gap-3">
                    <Button variant="outline" size="sm" onClick={resetFilters}>
                      Show All Journeys
                    </Button>
                    <Button asChild variant="primary" size="sm">
                      <Link to={buildLocalizedPath(lang, '/tailor-made')}>Request Custom Route</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {filteredTours.map((tour) => (
                    <StaggerItem key={tour.id} className="h-full">
                      <TourCard
                        lang={lang}
                        ctaLabel="Read the itinerary"
                        tour={{
                          slug: tour.slug,
                          title: tour.title,
                          tierLabel: 'tierLabel' in tour ? (tour.tierLabel as string) : undefined,
                          category: tour.categoryLabel,
                          destination: tour.destination,
                          days: tour.days,
                          nights: tour.nights,
                          shortDescription: tour.shortDescription,
                          coverImage: tour.coverImage,
                          price: tour.price,
                          currency: tour.currency,
                          pricingBasis: tour.pricingBasis,
                          isDemo: tour.isDemo,
                        }}
                      />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Destination Directory Index ("BROWSE BY PLACE — Every Route at a Glance") */}
      <section className="topo-bg py-20 lg:py-28 border-t border-ivory-300">
        <div className="container space-y-12">
          <ScrollReveal className="text-center space-y-1">
            <h2 className="editorial-heading-lg text-gold-600">ROUTE DIRECTORY</h2>
            <div className="inline-block">
              <p className="script-subtitle">Look up any journey by place</p>
              <WavyUnderline className="max-w-[240px] mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDEX_PLACES.map((group) => {
              const matching = allTours.filter((t) =>
                `${t.title} ${t.destination} ${t.categoryLabel}`
                  .toLowerCase()
                  .includes(group.key.toLowerCase())
              );
              if (matching.length === 0) return null;

              return (
                <div
                  key={group.heading}
                  className="bg-white border border-ivory-300 p-7 space-y-5 shadow-xs"
                >
                  <div className="border-b border-ivory-300 pb-3">
                    <h3 className="text-xs font-bold uppercase tracking-editorial text-olive-700">
                      {group.heading}
                    </h3>
                  </div>

                  <ul className="space-y-3.5 text-xs">
                    {matching.map((tour) => (
                      <li key={`${group.heading}-${tour.id}`}>
                        <Link
                          to={buildLocalizedPath(lang, `/safaris/${tour.slug}`)}
                          className="group flex items-baseline gap-2 text-charcoal-800 hover:text-olive-700 transition-colors"
                        >
                          <span className="font-medium leading-snug group-hover:underline">
                            {tour.days}-Day {tour.title}
                          </span>
                          <span className="flex-1 border-b border-dotted border-gold-300/80 min-w-[16px]" />
                          <span className="font-bold text-olive-700 shrink-0">{tour.days}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Warm Ochre Textured Custom Trip CTA Banner */}
      <section className="bg-gold-400 african-motif-overlay text-white py-20">
        <div className="container text-center max-w-2xl space-y-5">
          <h2 className="editorial-heading-lg text-white">DREAMING OF SOMETHING CUSTOM?</h2>
          <p className="font-script text-4xl sm:text-5xl text-white -mt-1">
            We will craft it from scratch
          </p>
          <p className="text-sm sm:text-base text-white/90">
            A honeymoon, a family safari, a Kilimanjaro summit, and Zanzibar together. Share your
            idea with our Zanzibar team.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <Button
              asChild
              size="lg"
              className="bg-white text-charcoal-900 hover:bg-ivory-100 border-white font-bold px-8"
            >
              <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                Design My Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            {whatsappNumber ? (
              <Button
                asChild
                variant="outlineLight"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-charcoal-900 font-bold px-8"
              >
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            ) : (
              <Button
                asChild
                variant="outlineLight"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-charcoal-900 font-bold px-8"
              >
                <Link to={buildLocalizedPath(lang, '/contact')}>Contact Our Team</Link>
              </Button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
