import { useEffect } from 'react';
import { Outlet, useLocation, useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner';
import { DemoBanner } from '@/components/layout/DemoBanner';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { TravelConciergeWidget } from '@/components/layout/TravelConciergeWidget';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { DEFAULT_LANGUAGE, isSupportedLanguage, type SupportedLanguage } from '@/lib/i18n';

export function PublicLayout() {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();
  const location = useLocation();

  const validLang: SupportedLanguage | null = isSupportedLanguage(lang) ? lang : null;

  useEffect(() => {
    if (validLang && i18n.language !== validLang) {
      i18n.changeLanguage(validLang);
    }
  }, [validLang, i18n]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  if (!validLang) {
    return <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />;
  }

  const isHome = location.pathname === `/${validLang}` || location.pathname === `/${validLang}/`;

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <DemoBanner />
      <PublicHeader lang={validLang} transparentHero={isHome} />
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet context={{ lang: validLang }} />
      </main>
      <PublicFooter lang={validLang} />
      <WhatsAppFloat lang={validLang} />
      <CookieConsentBanner lang={validLang} />
      <TravelConciergeWidget lang={validLang} />
      <MobileActionBar lang={validLang} />
    </div>
  );
}
