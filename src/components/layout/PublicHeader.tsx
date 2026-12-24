import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  Globe,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import {
  buildLocalizedPath,
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  switchLanguageInPath,
  type SupportedLanguage,
} from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { usePublicSiteSettings } from '@/hooks/usePublicContent';
import { prefetchByPath, prefetchRoute } from '@/lib/routePrefetch';

interface PublicHeaderProps {
  lang: SupportedLanguage;
  transparentHero?: boolean;
}

type MegaMenuId = 'journeys' | 'places' | 'plan' | 'discover';

interface MegaMenuCard {
  title: string;
  to: string;
  image: string;
}

interface MegaMenuConfig {
  heading: string;
  headingTo: string;
  cards: MegaMenuCard[];
  quickLinks: { label: string; to: string }[];
}

function useZanzibarTime(): string {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Dar_es_Salaam',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('EAT');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function PublicHeader({ lang }: PublicHeaderProps) {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const zanzibarTime = useZanzibarTime();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuId | null>(null);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setLangOpen(false);
  }, [location.pathname]);

  const { data: settings } = usePublicSiteSettings();
  const contactEmail = settings?.contact_email || '';
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Bunda Missionary Tours, I would like help planning a Tanzania & Zanzibar journey.'
      )}`
    : buildLocalizedPath(lang, '/contact');

  const MEGA_MENUS: Record<MegaMenuId, MegaMenuConfig> = {
    journeys: {
      heading: 'Explore Journeys',
      headingTo: buildLocalizedPath(lang, '/safaris'),
      cards: [
        {
          title: 'Wildlife Safaris',
          to: buildLocalizedPath(lang, '/safaris'),
          image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Zanzibar Escapes',
          to: buildLocalizedPath(lang, '/zanzibar'),
          image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Kilimanjaro Climbs',
          to: buildLocalizedPath(lang, '/kilimanjaro'),
          image: 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Cultural Tours',
          to: buildLocalizedPath(lang, '/cultural-experiences'),
          image: 'https://images.unsplash.com/photo-1526319238109-524eecb9b913?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Bush & Beach Combos',
          to: buildLocalizedPath(lang, '/safaris/grand-serengeti-ngorongoro-zanzibar-signature'),
          image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Honeymoon Escapes',
          to: buildLocalizedPath(lang, '/safaris/honeymoon-savannah-and-indian-ocean-escape'),
          image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Family Safaris',
          to: buildLocalizedPath(lang, '/safaris/family-safari-crater-and-zanzibar-shores'),
          image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Fly-In From Zanzibar',
          to: buildLocalizedPath(lang, '/safaris/fly-in-serengeti-ngorongoro-zanzibar-express'),
          image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=600&q=75',
        },
      ],
      quickLinks: [
        { label: 'All Journeys', to: buildLocalizedPath(lang, '/safaris') },
        { label: 'Tailor-Made Tours', to: buildLocalizedPath(lang, '/tailor-made') },
        { label: 'Direct Tour Booking', to: buildLocalizedPath(lang, '/booking') },
        { label: 'Zanzibar Holidays', to: buildLocalizedPath(lang, '/zanzibar') },
      ],
    },
    places: {
      heading: 'Explore Tanzania',
      headingTo: buildLocalizedPath(lang, '/destinations'),
      cards: [
        {
          title: 'Serengeti',
          to: buildLocalizedPath(lang, '/destinations/serengeti-national-park'),
          image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Ngorongoro Crater',
          to: buildLocalizedPath(lang, '/destinations/ngorongoro-crater'),
          image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Zanzibar',
          to: buildLocalizedPath(lang, '/destinations/zanzibar-archipelago'),
          image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Mount Kilimanjaro',
          to: buildLocalizedPath(lang, '/destinations/mount-kilimanjaro'),
          image: 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Tarangire',
          to: buildLocalizedPath(lang, '/destinations'),
          image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Lake Manyara',
          to: buildLocalizedPath(lang, '/destinations'),
          image: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Stone Town',
          to: buildLocalizedPath(lang, '/zanzibar'),
          image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Northern Parks',
          to: buildLocalizedPath(lang, '/safaris'),
          image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=75',
        },
      ],
      quickLinks: [
        { label: 'All Destinations', to: buildLocalizedPath(lang, '/destinations') },
        { label: 'Ndutu Calving Plains', to: buildLocalizedPath(lang, '/destinations/serengeti-national-park') },
        { label: 'Nungwi & Kendwa', to: buildLocalizedPath(lang, '/zanzibar') },
        { label: 'Lemosho & Machame Routes', to: buildLocalizedPath(lang, '/kilimanjaro') },
      ],
    },
    plan: {
      heading: 'Plan Your Trip',
      headingTo: buildLocalizedPath(lang, '/tailor-made'),
      cards: [
        {
          title: 'Tailor-Made Inquiry',
          to: buildLocalizedPath(lang, '/tailor-made'),
          image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Direct Tour Booking',
          to: buildLocalizedPath(lang, '/booking'),
          image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'When to Visit & Visas',
          to: buildLocalizedPath(lang, '/travel-info'),
          image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Travel FAQs',
          to: buildLocalizedPath(lang, '/faq'),
          image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=75',
        },
      ],
      quickLinks: [
        { label: 'Packing Essentials', to: buildLocalizedPath(lang, '/travel-info') },
        { label: 'Health & Vaccinations', to: buildLocalizedPath(lang, '/travel-info') },
        { label: 'Currencies & Quotations', to: buildLocalizedPath(lang, '/faq') },
        { label: 'Contact Zanzibar Office', to: buildLocalizedPath(lang, '/contact') },
      ],
    },
    discover: {
      heading: 'Safari Guides & Stories',
      headingTo: buildLocalizedPath(lang, '/journal'),
      cards: [
        {
          title: 'Great Migration',
          to: `${buildLocalizedPath(lang, '/')}#migration-tracker`,
          image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'The Big Five',
          to: buildLocalizedPath(lang, '/destinations'),
          image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Travel Journal',
          to: buildLocalizedPath(lang, '/journal'),
          image: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=600&q=75',
        },
        {
          title: 'Photo Gallery',
          to: buildLocalizedPath(lang, '/gallery'),
          image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=75',
        },
      ],
      quickLinks: [
        { label: 'Bush-to-Beach Planning', to: buildLocalizedPath(lang, '/journal') },
        { label: 'Cultural Heritage', to: buildLocalizedPath(lang, '/cultural-experiences') },
        { label: 'About Bunda Missionary Tours', to: buildLocalizedPath(lang, '/about') },
        { label: 'Zanzibar Seasons', to: buildLocalizedPath(lang, '/travel-info') },
      ],
    },
  };

  const mobileJourneys = [
    { label: t('nav.safaris'), to: buildLocalizedPath(lang, '/safaris') },
    { label: t('nav.zanzibar'), to: buildLocalizedPath(lang, '/zanzibar') },
    { label: t('nav.kilimanjaro'), to: buildLocalizedPath(lang, '/kilimanjaro') },
    { label: t('nav.cultural'), to: buildLocalizedPath(lang, '/cultural-experiences') },
    { label: t('nav.tailorMade'), to: buildLocalizedPath(lang, '/tailor-made') },
  ];

  const handleLanguageChange = (target: SupportedLanguage) => {
    setLangOpen(false);
    navigate(switchLanguageInPath(location.pathname, target));
  };

  const activeMega = openMenu ? MEGA_MENUS[openMenu] : null;

  return (
    <>
      {/* Top Olive Utility Bar */}
      <div className="bg-olive-700 text-ivory-100 text-[10px] sm:text-[11px] border-b border-olive-800">
        <div className="container h-7 sm:h-9 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-5 min-w-0">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 font-medium shrink-0">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-300" />
              <span>Zanzibar</span>
              <strong className="font-semibold tracking-wider">{zanzibarTime || 'EAT'}</strong>
            </span>
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-[380px]:inline truncate hover:text-gold-200 transition-colors"
              >
                +{whatsappNumber}
              </a>
            )}
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="hidden md:inline hover:text-gold-200 transition-colors"
              >
                {contactEmail}
              </a>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              to={buildLocalizedPath(lang, '/travel-info')}
              className="hidden sm:inline hover:text-gold-200 transition-colors"
            >
              Travel Guide
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((p) => !p)}
                aria-label="Select language"
                className="inline-flex items-center gap-1 uppercase tracking-widecaps font-medium hover:text-gold-200 transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                {lang.toUpperCase()}
                <ChevronDown className="h-3 w-3" />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute right-0 top-full mt-2 w-36 border border-ivory-300 bg-white text-charcoal p-1 shadow-lg z-50"
                  >
                    {SUPPORTED_LANGUAGES.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLanguageChange(code)}
                        className={cn(
                          'flex w-full items-center justify-between px-3 py-2 text-xs transition-colors',
                          code === lang
                            ? 'bg-olive-700 text-ivory font-medium'
                            : 'hover:bg-ivory-100'
                        )}
                      >
                        <span>{LANGUAGE_LABELS[code].native}</span>
                        <span className="uppercase opacity-70">{code}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {whatsappNumber ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-gold-200 transition-colors"
              >
                <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <Link
                to={buildLocalizedPath(lang, '/contact')}
                className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-gold-200 transition-colors"
              >
                <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>WhatsApp</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Crisp White Sticky Navigation + Hover Mega-Menu Container */}
      <header
        onMouseLeave={() => setOpenMenu(null)}
        className="sticky top-0 z-40 w-full bg-white/98 backdrop-blur-md border-b border-ivory-300 shadow-[0_1px_10px_rgba(30,27,24,0.05)]"
      >
        <div className="container flex h-14 sm:h-16 md:h-24 items-center justify-between gap-3 md:gap-4">
          <Link
            to={buildLocalizedPath(lang, '/')}
            aria-label="Bunda Missionary Tours Home"
            className="shrink-0"
          >
            <BrandLogo variant="dark" size="lg" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 h-full" aria-label="Primary">
            <Link
              to={buildLocalizedPath(lang, '/about')}
              onMouseEnter={() => {
                setOpenMenu(null);
                prefetchRoute('about');
              }}
              className="text-[11px] font-semibold uppercase tracking-widecaps text-charcoal-800 hover:text-gold-500 transition-colors"
            >
              {t('nav.about')}
            </Link>

            {(
              [
                { id: 'journeys', label: 'Journeys' },
                { id: 'places', label: 'Places' },
                { id: 'plan', label: 'Plan Your Trip' },
                { id: 'discover', label: 'Discover' },
              ] as const
            ).map((item) => {
              const active = openMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setOpenMenu(item.id)}
                  onClick={() => setOpenMenu(active ? null : item.id)}
                  aria-expanded={active}
                  className={cn(
                    'inline-flex items-center gap-1 h-full border-b-2 text-[11px] font-semibold uppercase tracking-widecaps transition-colors',
                    active
                      ? 'border-gold-400 text-gold-600'
                      : 'border-transparent text-charcoal-800 hover:text-gold-500'
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn('h-3 w-3 transition-transform duration-200', active && 'rotate-180')}
                  />
                </button>
              );
            })}

            <Link
              to={buildLocalizedPath(lang, '/contact')}
              onMouseEnter={() => {
                setOpenMenu(null);
                prefetchRoute('contact');
              }}
              className="text-[11px] font-semibold uppercase tracking-widecaps text-charcoal-800 hover:text-gold-500 transition-colors"
            >
              {t('nav.contact')}
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              asChild
              variant="gold"
              className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold px-6"
              size="md"
              onMouseEnter={() => prefetchRoute('tailorMade')}
            >
              <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                {t('nav.planJourney')}
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 text-charcoal-800"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Visual Editorial Photo Mega-Menu Dropdown */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full z-50"
            >
              <div className="container">
                <div className="grid grid-cols-12 bg-white border border-t-0 border-ivory-300 shadow-[0_24px_60px_rgba(20,18,15,0.22)] overflow-hidden">
                  {/* Left Photo Grid Panel */}
                  <div className="col-span-8 xl:col-span-9 p-8 space-y-6">
                    <div className="inline-block border-b border-gold-400 pb-1.5">
                      <Link
                        to={activeMega.headingTo}
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-editorial text-charcoal-900 hover:text-olive-700"
                      >
                        {activeMega.heading}
                        <ArrowRight className="h-3.5 w-3.5 text-gold-500" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      {activeMega.cards.map((card) => (
                        <Link
                          key={card.title}
                          to={card.to}
                          onMouseEnter={() => prefetchByPath(card.to)}
                          onClick={() => setOpenMenu(null)}
                          className="group space-y-2 block"
                        >
                          <div className="aspect-[16/10] overflow-hidden bg-espresso-900">
                            <img
                              src={card.image}
                              alt={card.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <p className="text-[10px] font-bold uppercase tracking-widecaps text-charcoal-900 group-hover:text-olive-700 transition-colors">
                            {card.title}
                          </p>
                        </Link>
                      ))}
                    </div>

                    {activeMega.quickLinks.length > 0 && (
                      <div className="pt-4 border-t border-ivory-200 flex flex-wrap gap-x-6 gap-y-2 text-xs text-charcoal-600">
                        {activeMega.quickLinks.map((ql) => (
                          <Link
                            key={ql.label}
                            to={ql.to}
                            onClick={() => setOpenMenu(null)}
                            className="hover:text-olive-700 hover:underline transition-colors"
                          >
                            {ql.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Deep Olive Editorial CTA Column */}
                  <div className="col-span-4 xl:col-span-3 bg-olive-700 african-motif-overlay text-white p-7 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <p className="text-xs font-bold uppercase tracking-editorial text-white">
                        Start From Scratch?
                      </p>
                      <div className="aspect-[16/10] overflow-hidden bg-espresso-900">
                        <img
                          src="https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=600&q=75"
                          alt="Giraffes in Tanzania"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-xs leading-relaxed text-ivory-100/90">
                        Tell us who is travelling and when. Our Zanzibar team will craft the first
                        draft of your journey with you.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <Button
                        asChild
                        variant="gold"
                        size="sm"
                        className="w-full bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-bold"
                      >
                        <Link
                          to={buildLocalizedPath(lang, '/tailor-made')}
                          onClick={() => setOpenMenu(null)}
                        >
                          Design My Journey
                        </Link>
                      </Button>

                      {whatsappNumber ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 border border-white/35 py-2 text-[11px] font-semibold text-white hover:bg-white/10 transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      ) : (
                        <Link
                          to={buildLocalizedPath(lang, '/contact')}
                          onClick={() => setOpenMenu(null)}
                          className="flex w-full items-center justify-center gap-2 border border-white/35 py-2 text-[11px] font-semibold text-white hover:bg-white/10 transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Contact Us
                        </Link>
                      )}

                      <Link
                        to={buildLocalizedPath(lang, '/travel-info')}
                        onClick={() => setOpenMenu(null)}
                        className="flex w-full items-center justify-center gap-2 border border-white/35 py-2 text-[11px] font-semibold text-white hover:bg-white/10 transition-colors"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Tanzania Travel Guide
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-ivory-300 bg-white"
            >
              <div className="container py-6 space-y-5">
                <div className="space-y-2">
                  <p className="eyebrow">Journeys</p>
                  <div className="grid grid-cols-1 gap-1.5 pl-3 border-l-2 border-gold-400">
                    {mobileJourneys.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="py-1.5 text-sm font-medium text-charcoal-800 hover:text-olive-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-ivory-300 text-sm">
                  {[
                    { label: 'Destinations', path: '/destinations' },
                    { label: 'About Us', path: '/about' },
                    { label: 'Travel Journal', path: '/journal' },
                    { label: 'Travel Info', path: '/travel-info' },
                    { label: 'Gallery', path: '/gallery' },
                    { label: 'FAQ', path: '/faq' },
                    { label: 'Booking', path: '/booking' },
                    { label: 'Contact', path: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.path}
                      to={buildLocalizedPath(lang, item.path)}
                      className="py-1 font-medium text-charcoal-700 hover:text-olive-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-ivory-300">
                  <span className="text-[11px] font-semibold uppercase tracking-widecaps text-charcoal-500">
                    Language
                  </span>
                  <div className="flex items-center gap-1.5">
                    {SUPPORTED_LANGUAGES.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLanguageChange(code)}
                        className={cn(
                          'px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide border transition-colors',
                          code === lang
                            ? 'bg-olive-700 text-white border-olive-700'
                            : 'bg-ivory-100 text-charcoal-700 border-ivory-300'
                        )}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  variant="gold"
                  className="w-full bg-gold-400 hover:bg-gold-500 text-white border-gold-400"
                >
                  <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                    {t('nav.planJourney')}
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Signature Vertical Right-Edge "OUR SAFARIS" Tab */}
      <Link
        to={buildLocalizedPath(lang, '/safaris')}
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-gold-400 hover:bg-terracotta-600 text-white px-2.5 py-5 text-[10px] font-bold uppercase tracking-[0.22em] shadow-lg transition-colors"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        OUR SAFARIS
      </Link>
    </>
  );
}
