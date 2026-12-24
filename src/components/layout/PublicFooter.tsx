import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicSiteSettings } from '@/hooks/usePublicContent';

interface PublicFooterProps {
  lang: SupportedLanguage;
}

/**
 * Subtle hand-drawn African-inspired motif SVG pattern tiled across the right side of the footer.
 */
const AFRICAN_MOTIF_SVG = `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' opacity='0.065'%3E%3Cpath d='M12 18c6-8 16-8 22 0s-4 18-12 16c-6-2-6-10 0-12 4-1 7 2 5 6'/%3E%3Cpath d='M58 14l10 14-10 14M72 14l10 14-10 14'/%3E%3Cpath d='M96 14c8 4 12 12 8 20-4 7-14 6-16-2'/%3E%3Ccircle cx='24' cy='62' r='8'/%3E%3Ccircle cx='24' cy='62' r='3'/%3E%3Cpath d='M48 64c6-10 14-10 20 0s14 10 20 0'/%3E%3Cpath d='M98 56l10 6-10 6 10 6'/%3E%3Cpath d='M10 98l8-10 8 10 8-10 8 10'/%3E%3Cpath d='M58 92c8-6 18-2 18 8 0 8-10 12-16 6-4-4-2-10 4-10'/%3E%3Ccircle cx='98' cy='96' r='2.5' fill='%23ffffff'/%3E%3Ccircle cx='108' cy='104' r='2' fill='%23ffffff'/%3E%3Cpath d='M90 108c6-4 14-4 20 0'/%3E%3C/g%3E%3C/svg%3E")`;

export function PublicFooter({ lang }: PublicFooterProps) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const { data: settings } = usePublicSiteSettings();
  const contactEmail = settings?.contact_email || 'Pending official client email';
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const officeAddress = settings?.office_address || 'Zanzibar, Tanzania';
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setName('');
    setEmail('');
  };

  return (
    <footer className="relative bg-espresso-900 text-ivory-200 overflow-hidden">
      {/* Subtle African Motif Pattern on Right Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%]"
        style={{
          backgroundImage: AFRICAN_MOTIF_SVG,
          backgroundRepeat: 'repeat',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, black 100%)',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, black 100%)',
        }}
      />

      {/* Top Brand + Inline Newsletter Row */}
      <div className="container relative z-10 py-16 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="light" size="md" />
            <p className="font-script text-3xl text-gold-400 pt-1">
              Discover Tanzania, experience Africa
            </p>
            <p className="text-sm leading-relaxed text-ivory-300/75 max-w-md">
              Tailor-made wildlife safaris, Kilimanjaro climbs, and Zanzibar holidays planned from
              our home base in Zanzibar, Tanzania. Tell us what you want to experience and we will
              craft the journey around you.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-8 space-y-4">
            <h3 className="font-sans text-sm font-bold uppercase tracking-editorial text-white">
              Stay Connected to the Wild
            </h3>
            <p className="text-sm text-ivory-300/75">
              Join the Bunda Missionary Tours Travel Circle for safari inspiration, seasonal updates,
              and travel tips from Zanzibar &amp; Tanzania.
            </p>
            {subscribed ? (
              <p className="text-sm text-gold-300 border border-gold-400/30 bg-white/5 px-4 py-3">
                Thank you. Newsletter delivery will activate once your email provider is configured.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch max-w-xl"
              >
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-white/5 border-white/15 text-ivory placeholder:text-ivory-300/45 sm:border-r-0"
                />
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="bg-white/5 border-white/15 text-ivory placeholder:text-ivory-300/45 sm:border-r-0"
                />
                <Button
                  type="submit"
                  variant="gold"
                  className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 px-7 shrink-0 font-semibold"
                >
                  SIGN UP
                </Button>
              </form>
            )}
            <p className="text-[11px] text-ivory-300/55">
              By signing up you agree to our{' '}
              <Link
                to={buildLocalizedPath(lang, '/privacy-policy')}
                className="underline hover:text-gold-300"
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      {/* 5-Column Editorial Links Grid */}
      <div className="container relative z-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 text-sm">
          {/* 1. JOURNEYS */}
          <div className="space-y-4">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-editorial text-white">
                Journeys
              </h4>
              <div className="h-0.5 w-10 bg-gold-400 mt-2.5" />
            </div>
            <ul className="space-y-2.5 text-ivory-300/75">
              <li>
                <Link to={buildLocalizedPath(lang, '/safaris')} className="hover:text-white transition-colors">
                  Safaris
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/kilimanjaro')} className="hover:text-white transition-colors">
                  Kilimanjaro
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/zanzibar')} className="hover:text-white transition-colors">
                  Zanzibar
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/safaris')} className="hover:text-white transition-colors">
                  All journeys
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/cultural-experiences')} className="hover:text-white transition-colors">
                  Cultural experiences
                </Link>
              </li>
            </ul>
          </div>

          {/* 2. PLACES */}
          <div className="space-y-4">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-editorial text-white">
                Places
              </h4>
              <div className="h-0.5 w-10 bg-gold-400 mt-2.5" />
            </div>
            <ul className="space-y-2.5 text-ivory-300/75">
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations/serengeti-national-park')} className="hover:text-white transition-colors">
                  Serengeti
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations/ngorongoro-crater')} className="hover:text-white transition-colors">
                  Ngorongoro Crater
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations')} className="hover:text-white transition-colors">
                  Tarangire
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations')} className="hover:text-white transition-colors">
                  Lake Manyara
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations/mount-kilimanjaro')} className="hover:text-white transition-colors">
                  Mount Kilimanjaro
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/destinations/zanzibar-archipelago')} className="hover:text-white transition-colors">
                  Zanzibar
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. PLAN YOUR TRIP */}
          <div className="space-y-4">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-editorial text-white">
                Plan Your Trip
              </h4>
              <div className="h-0.5 w-10 bg-gold-400 mt-2.5" />
            </div>
            <ul className="space-y-2.5 text-ivory-300/75">
              <li>
                <Link to={buildLocalizedPath(lang, '/tailor-made')} className="hover:text-white transition-colors">
                  Request an itinerary
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/travel-info')} className="hover:text-white transition-colors">
                  When to come
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/travel-info')} className="hover:text-white transition-colors">
                  Travel health
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/booking')} className="hover:text-white transition-colors">
                  Booking information
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/faq')} className="hover:text-white transition-colors">
                  Travel FAQs
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/journal')} className="hover:text-white transition-colors">
                  Safari guides
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/tailor-made')} className="hover:text-white transition-colors">
                  Custom quotations
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. COMPANY */}
          <div className="space-y-4">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-editorial text-white">
                Company
              </h4>
              <div className="h-0.5 w-10 bg-gold-400 mt-2.5" />
            </div>
            <ul className="space-y-2.5 text-ivory-300/75">
              <li>
                <Link to={buildLocalizedPath(lang, '/about')} className="hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <a href={`${buildLocalizedPath(lang, '/')}#migration-tracker`} className="hover:text-white transition-colors">
                  Great Migration
                </a>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/gallery')} className="hover:text-white transition-colors">
                  Travel gallery
                </Link>
              </li>
              <li>
                <Link to={buildLocalizedPath(lang, '/contact')} className="hover:text-white transition-colors">
                  Contact us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-gold-300 transition-colors">
                  {t('footer.adminPortal')}
                </Link>
              </li>
            </ul>
          </div>

          {/* 5. TALK TO US */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-editorial text-white">
                Talk to Us
              </h4>
              <div className="h-0.5 w-10 bg-gold-400 mt-2.5" />
            </div>
            <ul className="space-y-2.5 text-ivory-300/75">
              <li>{whatsappNumber ? `+${whatsappNumber}` : 'Phone / WhatsApp Pending'}</li>
              <li className="break-all">{contactEmail}</li>
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                ) : (
                  <Link to={buildLocalizedPath(lang, '/contact')} className="hover:text-white transition-colors">
                    Chat on WhatsApp
                  </Link>
                )}
              </li>
              <li>{officeAddress}</li>
            </ul>
            <Button
              asChild
              variant="outlineLight"
              size="md"
              className="mt-3 border-white/40 text-white hover:bg-gold-400 hover:border-gold-400 hover:text-white font-semibold tracking-editorial"
            >
              <Link to={buildLocalizedPath(lang, '/tailor-made')}>PLAN MY SAFARI</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-300/60">
          <div className="flex flex-wrap items-center gap-6">
            <p>
              © {new Date().getFullYear()} Bunda Missionary Tours. {t('footer.rights')}
            </p>
            <Link to={buildLocalizedPath(lang, '/terms-and-conditions')} className="hover:text-white transition-colors">
              {t('footer.terms')}
            </Link>
            <Link to={buildLocalizedPath(lang, '/privacy-policy')} className="hover:text-white transition-colors">
              {t('footer.privacy')}
            </Link>
          </div>
          <p className="text-[11px] text-ivory-300/50">Zanzibar · Tanzania</p>
        </div>
      </div>
    </footer>
  );
}
