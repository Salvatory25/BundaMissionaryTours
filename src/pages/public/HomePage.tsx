import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Compass, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { TourCard } from '@/components/marketing/TourCard';
import { BrushEdgeDivider } from '@/components/marketing/BrushEdgeDivider';
import { WavyUnderline } from '@/components/marketing/WavyUnderline';
import {
  ScrollProgressBar,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/marketing/ScrollReveal';
import { HomeTripDraftBuilder } from '@/components/marketing/HomeTripDraftBuilder';
import { HomeWildlifeSection } from '@/components/marketing/HomeWildlifeSection';
import { HomeMigrationTracker } from '@/components/marketing/HomeMigrationTracker';
import {
  buildFaqSchema,
  buildTravelAgencySchema,
  buildWebsiteSchema,
  SeoHead,
} from '@/lib/seo';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import {
  usePageContent,
  usePublicFaqs,
  usePublicSiteSettings,
  usePublicTestimonials,
  usePublicTours,
} from '@/hooks/usePublicContent';
import { cn } from '@/lib/utils';

const DEFAULT_HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85',
    label: 'Serengeti Plains',
  },
  {
    url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=2000&q=85',
    label: 'Zanzibar Coast',
  },
  {
    url: 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=2000&q=85',
    label: 'Mount Kilimanjaro',
  },
];

const CHAPTER_LIST = [
  {
    numeral: 'I',
    title: 'THE PLAINS',
    duration: '2 TO 7 DAYS',
    description:
      'Wildlife safaris across the Serengeti, Ngorongoro Crater, Tarangire, and Lake Manyara.',
    path: '/safaris',
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
  },
  {
    numeral: 'II',
    title: 'THE ISLAND',
    duration: '3 TO 7 DAYS',
    description:
      'Stone Town heritage walks, spice farms, dhow sails, and turquoise beaches in Zanzibar.',
    path: '/zanzibar',
    image:
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
  },
  {
    numeral: 'III',
    title: 'THE MOUNTAIN',
    duration: '6 TO 8 DAYS',
    description:
      'Thoughtfully acclimatized climbs up Mount Kilimanjaro via Lemosho, Machame, and Rongai.',
    path: '/kilimanjaro',
    image:
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    numeral: 'IV',
    title: 'LIVING CULTURE',
    duration: '1 TO 4 DAYS',
    description:
      'Respectful encounters with Swahili coastal traditions, spice communities, and local heritage.',
    path: '/cultural-experiences',
    image:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
  },
];

export function HomePage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { t } = useTranslation();
  const [activeChapterIdx, setActiveChapterIdx] = useState(2);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const { data: settings } = usePublicSiteSettings();
  const { data: page } = usePageContent('home');
  const { data: toursData } = usePublicTours(lang);
  const { data: faqsData } = usePublicFaqs(lang);
  const { data: testimonials = [] } = usePublicTestimonials();

  const heroSlides = useMemo(() => {
    if (page?.hero_images) {
      try {
        const parsed = JSON.parse(page.hero_images);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((u): u is string => typeof u === 'string' && u.trim().length > 0);
          if (valid.length > 0) {
            return valid.map((url, idx) => ({ url, label: `Slide ${idx + 1}` }));
          }
        }
      } catch {
        // fall through to defaults
      }
    }
    const customHeroImage = page?.hero_image || settings?.hero_image_url;
    if (!customHeroImage) return DEFAULT_HERO_SLIDES;
    const rest = DEFAULT_HERO_SLIDES.filter((s) => s.url !== customHeroImage);
    return [{ url: customHeroImage, label: 'Bunda Featured' }, ...rest];
  }, [page?.hero_images, page?.hero_image, settings?.hero_image_url]);

  const safeSlideIdx = heroSlides.length > 0 ? heroSlideIdx % heroSlides.length : 0;

  // Auto-advance hero slideshow every 4.5 seconds
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [heroSlides.length, safeSlideIdx]);

  // Preload next slide for seamless crossfade
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const nextSlide = heroSlides[(safeSlideIdx + 1) % heroSlides.length];
    if (nextSlide?.url) {
      const img = new Image();
      img.src = nextSlide.url;
    }
  }, [safeSlideIdx, heroSlides]);

  const chapters = useMemo(() => {
    const keys = ['chapter_1_image', 'chapter_2_image', 'chapter_3_image', 'chapter_4_image'] as const;
    return CHAPTER_LIST.map((ch, idx) => {
      const k = keys[idx];
      const override = page?.[k];
      return {
        ...ch,
        image: override !== undefined ? override : ch.image,
      };
    });
  }, [page]);

  const introImage =
    page?.intro_image !== undefined
      ? page.intro_image
      : 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1400&q=80';

  const faqImage =
    page?.faq_image !== undefined
      ? page.faq_image
      : 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80';

  const guideImage = page?.guide_image || '';

  const tours = toursData?.tours ?? [];
  const faqs = faqsData?.faqs ?? [];
  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date());

  return (
    <>
      <SeoHead
        title="Bunda Missionary Tours | Tanzania Safaris, Kilimanjaro & Zanzibar Holidays"
        description="Arusha-based Tanzania safari and travel specialists. Tailor-made Serengeti & Ngorongoro wildlife safaris, Mount Kilimanjaro climbs, and Zanzibar beach holidays."
        lang={lang}
        canonicalPath="/"
        image={heroSlides[0]?.url}
        imageAlt="Serengeti wildlife safari and Zanzibar holidays with Bunda Missionary Tours"
        structuredData={[
          buildTravelAgencySchema(),
          buildWebsiteSchema(),
          ...(buildFaqSchema(faqs.slice(0, 6)) ? [buildFaqSchema(faqs.slice(0, 6))!] : []),
        ]}
      />

      <ScrollProgressBar />

      {/* 1. Centered Editorial Full-Bleed Hero with Automatic Slideshow */}
      <section className="relative flex min-h-[74vh] sm:min-h-[84vh] flex-col justify-between bg-espresso-900 text-ivory overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={heroSlides[safeSlideIdx]?.url}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.3, ease: 'easeInOut' },
              scale: { duration: 5.5, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${heroSlides[safeSlideIdx]?.url}")`,
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/65" />

        <div className="container relative z-10 flex-1 flex flex-col items-center justify-center text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl space-y-4"
          >
            <h1 className="editorial-heading-xl text-ivory drop-shadow-md">
              {page?.hero_headline || settings?.hero_headline || 'DISCOVER TANZANIA'}
            </h1>
            <div className="inline-block relative -mt-1 sm:-mt-2 pb-3">
              <p className="font-script text-[2.65rem] sm:text-5xl md:text-6xl text-ivory drop-shadow-md">
                {page?.hero_script_line || settings?.hero_script_line || 'Experience Africa'}
              </p>
              <WavyUnderline
                immediate
                delay={0.45}
                className="h-4 sm:h-5 -mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
              />
            </div>
            <p className="max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-ivory-100/95 pt-3">
              {page?.hero_subheadline || settings?.hero_subheadline || t('hero.subheadline')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <Button
                asChild
                size="lg"
                variant="gold"
                className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-bold px-8"
              >
                <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                  {t('hero.planCta')}
                </Link>
              </Button>
              <Button
                asChild
                variant="outlineLight"
                size="lg"
                className="border-white/80 text-white hover:bg-white hover:text-charcoal-900 font-bold px-8"
              >
                <a href="#chapters">{t('hero.exploreCta')}</a>
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 pb-14 sm:pb-16 text-center space-y-3.5">
          {heroSlides.length > 1 && (
            <div className="flex items-center justify-center gap-2" aria-label="Hero slides">
              {heroSlides.map((slide, idx) => (
                <button
                  key={`${slide.url}-${idx}`}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.label}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-500',
                    idx === safeSlideIdx
                      ? 'w-7 bg-gold-400'
                      : 'w-2 bg-white/45 hover:bg-white/75'
                  )}
                />
              ))}
            </div>
          )}
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-ivory/90">
            SERENGETI &nbsp;·&nbsp; NGORONGORO &nbsp;·&nbsp; KILIMANJARO &nbsp;·&nbsp; ZANZIBAR
          </p>
        </div>

        <BrushEdgeDivider fill="#3E532E" />
      </section>

      {/* 2. Deep Olive Monthly Season Ribbon */}
      <section className="bg-olive-700 african-motif-overlay text-ivory border-b border-olive-800">
        <div className="container py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 lg:gap-12">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-editorial text-gold-300 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-gold-400 inline-block" />
                This Month
              </p>
              <p className="font-script text-3xl text-white leading-none mt-1">{monthName}</p>
            </div>
            <div className="border-l border-white/15 pl-6">
              <p className="text-[10px] uppercase tracking-editorial text-ivory-200/70">
                Mainland Wildlife
              </p>
              <p className="text-sm font-bold text-white">
                {page?.ribbon_wildlife_title || 'Southern Serengeti & Ndutu'}
              </p>
              <p className="text-xs text-ivory-200/75">
                {page?.ribbon_wildlife_sub || 'Seasonal wildlife plains'}
              </p>
            </div>
            <div className="border-l border-white/15 pl-6">
              <p className="text-[10px] uppercase tracking-editorial text-ivory-200/70">
                Zanzibar &amp; Coast
              </p>
              <p className="text-sm font-bold text-white">
                {page?.ribbon_coast_title || 'Warm Indian Ocean Season'}
              </p>
              <p className="text-xs text-ivory-200/75">
                {page?.ribbon_coast_sub || 'Ideal for safari & beach pairings'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              asChild
              size="sm"
              variant="gold"
              className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold"
            >
              <a href="#migration-tracker">Track the Migration</a>
            </Button>
            <Button
              asChild
              size="sm"
              variant="gold"
              className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold"
            >
              <Link to={buildLocalizedPath(lang, '/travel-info')}>When to Come</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Split 50/50 Editorial Chapters ("Four chapters, explore in any order") */}
      <section id="chapters" className="grid grid-cols-1 lg:grid-cols-12 bg-ivory-100 overflow-hidden">
        {chapters[activeChapterIdx]?.image && (
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[600px] overflow-hidden bg-espresso-900">
            <AnimatePresence mode="wait">
              <motion.img
                key={chapters[activeChapterIdx].image}
                src={chapters[activeChapterIdx].image}
                alt={chapters[activeChapterIdx].title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        )}

        <ScrollReveal
          direction="right"
          className={cn(
            chapters[activeChapterIdx]?.image ? 'lg:col-span-7' : 'lg:col-span-12 max-w-4xl mx-auto w-full',
            'p-8 sm:p-14 lg:p-20 flex flex-col justify-center space-y-8'
          )}
        >
          <div className="space-y-1">
            <h2 className="editorial-heading-lg text-gold-600">CONTENTS</h2>
            <div className="inline-block">
              <p className="script-subtitle">Four chapters, explore in any order</p>
              <WavyUnderline className="max-w-[240px]" />
            </div>
          </div>

          <div className="divide-y divide-ivory-300 border-t border-ivory-300">
            {chapters.map((ch, idx) => (
              <Link
                key={ch.numeral}
                to={buildLocalizedPath(lang, ch.path)}
                onMouseEnter={() => setActiveChapterIdx(idx)}
                className={cn(
                  'group block py-5 transition-colors',
                  activeChapterIdx === idx ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                )}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-base text-gold-600 w-6 shrink-0">
                    {ch.numeral}
                  </span>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold uppercase tracking-widecaps text-charcoal-900 group-hover:text-olive-700">
                        {ch.title}
                      </span>
                      <span className="flex-1 border-b border-dotted border-charcoal-300" />
                      <span className="text-[11px] font-semibold uppercase tracking-widecaps text-gold-600 shrink-0">
                        {ch.duration}
                      </span>
                    </div>
                    <p className="text-sm text-charcoal-500 leading-relaxed">{ch.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Split 50/50 Editorial Introduction With Drop-Cap */}
      <section className="grid grid-cols-1 lg:grid-cols-12 bg-white overflow-hidden">
        {introImage && (
          <ScrollReveal
            direction="left"
            className="lg:col-span-6 relative min-h-[380px] lg:min-h-[580px] overflow-hidden bg-espresso-900"
          >
            <img
              src={introImage}
              alt="Tanzania wildlife on the savannah"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </ScrollReveal>
        )}

        <ScrollReveal
          direction="right"
          delay={0.1}
          className={cn(
            introImage ? 'lg:col-span-6' : 'lg:col-span-12 max-w-4xl mx-auto w-full',
            'p-8 sm:p-14 lg:p-20 flex flex-col justify-center space-y-6'
          )}
        >
          <div className="space-y-1">
            <h2 className="editorial-heading-lg text-gold-600">
              {page?.intro_heading || 'A JOURNEY WORTH LIVING'}
            </h2>
            <div className="inline-block">
              <p className="script-subtitle">{page?.intro_script || 'A word from Arusha'}</p>
              <WavyUnderline className="max-w-[200px]" />
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-charcoal-600 max-w-xl">
            <p>
              <span className="float-left font-display text-6xl font-bold leading-[0.82] text-gold-400 pr-3 pt-1">
                {(page?.intro_paragraph_1 || 'B').charAt(0)}
              </span>
              {(
                page?.intro_paragraph_1 ||
                'Bunda Missionary Tours welcomes international travelers from our home base in Arusha, Tanzania. Rather than handing you a rigid off-the-shelf itinerary, we start with your dates, your travel companions, and the landscapes you most want to experience — and craft the journey around them.'
              ).slice(1)}
            </p>
            <p>
              {page?.intro_paragraph_2 ||
                'From private wildlife drives across the Serengeti and Ngorongoro Crater to guided Kilimanjaro ascents and unhurried days along Zanzibar’s spice-scented coast, every proposal is transparent, itemized, and coordinated with genuine local care.'}
            </p>
          </div>

          <div className="pt-2">
            <Button
              asChild
              variant="outline"
              className="border-olive-700 text-olive-700 hover:bg-olive-700 hover:text-white"
            >
              <Link to={buildLocalizedPath(lang, '/about')}>
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Interactive "Design Your Journey" First Draft Builder */}
      <HomeTripDraftBuilder lang={lang} />

      {/* 6. Featured Sample Itineraries on Topographic Cream Background */}
      <section className="topo-bg py-14 lg:py-28">
        <div className="container space-y-8 lg:space-y-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="editorial-heading-lg text-gold-600">JOURNEYS TO START FROM</h2>
              <div className="inline-block">
                <p className="script-subtitle">Every one can be tailored</p>
                <WavyUnderline className="max-w-[220px]" />
              </div>
              <p className="md:hidden text-[11px] text-charcoal-400 pt-1">
                Swipe sideways to explore journeys →
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="hidden md:inline-flex border-olive-700 text-olive-700 hover:bg-olive-700 hover:text-white shrink-0"
            >
              <Link to={buildLocalizedPath(lang, '/safaris')}>
                View All Journeys
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </ScrollReveal>

          <StaggerGroup className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible">
            {tours.slice(0, 9).map((tour) => (
              <StaggerItem
                key={tour.id}
                className="min-w-[82vw] sm:min-w-[340px] md:min-w-0 snap-start h-full"
              >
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

          <div className="pt-4 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-olive-700 text-olive-700 hover:bg-olive-700 hover:text-white font-bold px-10 tracking-editorial"
            >
              <Link to={buildLocalizedPath(lang, '/safaris')}>
                See All Journeys
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Interactive Wildlife Guide ("Who You Might Meet") */}
      <HomeWildlifeSection lang={lang} pageImages={page} />

      {/* 8. Interactive Month-by-Month Great Migration Tracker */}
      <HomeMigrationTracker lang={lang} />

      {/* 9. Split 50/50 Photo + Interactive FAQ Accordion */}
      <section className="grid grid-cols-1 lg:grid-cols-12 bg-ivory-100 border-t border-ivory-300 overflow-hidden">
        {faqImage && (
          <ScrollReveal
            direction="left"
            className="lg:col-span-6 relative min-h-[360px] lg:min-h-[560px] overflow-hidden bg-espresso-900"
          >
            <img
              src={faqImage}
              alt="Tanzania and Zanzibar travel scenery"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </ScrollReveal>
        )}

        <ScrollReveal
          direction="right"
          delay={0.1}
          className={cn(
            faqImage ? 'lg:col-span-6' : 'lg:col-span-12 max-w-4xl mx-auto w-full',
            'p-8 sm:p-14 lg:p-20 flex flex-col justify-center space-y-6'
          )}
        >
          <div className="space-y-1">
            <h2 className="editorial-heading-lg text-gold-600">
              {page?.faq_heading || 'BEFORE YOU BEGIN'}
            </h2>
            <p className="script-subtitle">
              {page?.faq_script || 'What travelers ask us first'}
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue={faqs[0]?.id} className="border-t border-ivory-300">
            {faqs.slice(0, 6).map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="font-sans text-sm sm:text-base font-bold text-charcoal-900 hover:text-olive-700 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-charcoal-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {testimonials.length > 0 && (
            <div className="pt-4 border-t border-ivory-300 space-y-2">
              <p className="eyebrow">Verified Guest Reflection</p>
              <blockquote className="text-sm italic text-charcoal-700">
                “{testimonials[0].quote}”
              </blockquote>
              <p className="text-xs font-semibold text-olive-700">
                — {testimonials[0].author_name}
                {testimonials[0].author_country ? `, ${testimonials[0].author_country}` : ''}
              </p>
            </div>
          )}

          <div>
            <Link
              to={buildLocalizedPath(lang, '/faq')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widecaps text-gold-600 hover:text-olive-700"
            >
              Read All FAQs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 10. Deep Olive Tanzania Travel Planning Guide Banner */}
      <section className="bg-olive-700 african-motif-overlay text-ivory py-20 lg:py-24 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5 flex justify-center">
              <div className="relative bg-espresso-900 border border-gold-300/30 w-full max-w-sm shadow-2xl overflow-hidden text-center">
                {guideImage && (
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={guideImage}
                      alt="Your Tanzania Travel Guide"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-8 space-y-6">
                  <img
                    src="/assets/bunda-logo.png"
                    alt="Bunda Missionary Tours"
                    className="h-20 w-20 object-contain mx-auto"
                  />
                  <div className="space-y-1">
                    <p className="font-script text-2xl text-gold-300">Arusha &amp; Zanzibar</p>
                    <p className="font-display text-3xl uppercase tracking-wide text-white">
                      Your Tanzania Travel Guide
                    </p>
                  </div>
                  <p className="text-xs text-ivory-200/75 leading-relaxed">
                    Seasons · Visas · Packing · Safari &amp; Zanzibar Logistics
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h2 className="editorial-heading-lg text-white">
                  {page?.guide_heading || 'YOUR TANZANIA TRAVEL GUIDE'}
                </h2>
                <div className="inline-block">
                  <p className="font-script text-3xl sm:text-4xl text-gold-200">
                    {page?.guide_script || 'Everything you need before you fly'}
                  </p>
                  <WavyUnderline className="max-w-[250px]" />
                </div>
              </div>
              <p className="text-sm sm:text-base text-ivory-200/85 leading-relaxed max-w-2xl">
                {page?.guide_description ||
                  'Explore our practical planning pages covering the best months for wildlife and Zanzibar beaches, entry visas, packing lists for bush flights, and how custom quotations work.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="border border-white/20 bg-white/5 p-4 flex items-center gap-3.5">
                  <Calendar className="h-5 w-5 text-gold-300 shrink-0" />
                  <p className="text-xs text-ivory-100">
                    12 months of Tanzania &amp; Zanzibar weather at a glance
                  </p>
                </div>
                <div className="border border-white/20 bg-white/5 p-4 flex items-center gap-3.5">
                  <Compass className="h-5 w-5 text-gold-300 shrink-0" />
                  <p className="text-xs text-ivory-100">
                    Great Migration routes &amp; park-to-island connections
                  </p>
                </div>
                <div className="border border-white/20 bg-white/5 p-4 flex items-center gap-3.5">
                  <FileText className="h-5 w-5 text-gold-300 shrink-0" />
                  <p className="text-xs text-ivory-100">
                    Transparent itemized quotations &amp; downloadable PDF proposals
                  </p>
                </div>
                <div className="border border-white/20 bg-white/5 p-4 flex items-center gap-3.5">
                  <BookOpen className="h-5 w-5 text-gold-300 shrink-0" />
                  <p className="text-xs text-ivory-100">
                    Visas, vaccinations, packing, and currency guidance
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-3">
                <Button
                  asChild
                  size="lg"
                  variant="gold"
                  className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold"
                >
                  <Link to={buildLocalizedPath(lang, '/travel-info')}>
                    Open Travel Guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outlineLight"
                  size="lg"
                  className="border-white/50 text-white hover:bg-white hover:text-charcoal-900"
                >
                  <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                    Request Custom Proposal
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
