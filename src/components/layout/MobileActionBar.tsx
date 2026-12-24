import { Link } from 'react-router-dom';
import { Compass, MessageCircle, Sparkles } from 'lucide-react';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicSiteSettings } from '@/hooks/usePublicContent';

export function MobileActionBar({ lang }: { lang: SupportedLanguage }) {
  const { data: settings } = usePublicSiteSettings();
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Bunda Missionary Tours, I would like to inquire about a Tanzania / Zanzibar trip.'
      )}`
    : null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/98 backdrop-blur-md border-t border-ivory-300 shadow-[0_-4px_18px_rgba(20,18,15,0.08)] px-3 py-2">
      <div className="grid grid-cols-12 gap-2 items-center">
        <Link
          to={buildLocalizedPath(lang, '/safaris')}
          className="col-span-3 flex flex-col items-center justify-center py-1.5 text-[10px] font-bold uppercase tracking-wide text-charcoal-700"
        >
          <Compass className="h-4 w-4 text-olive-700 mb-0.5" />
          Journeys
        </Link>

        <Link
          to={buildLocalizedPath(lang, '/tailor-made')}
          className="col-span-6 flex items-center justify-center gap-1.5 bg-gold-400 active:bg-gold-500 text-white py-2.5 px-3 text-[11px] font-bold uppercase tracking-widecaps shadow-xs"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Plan My Trip
        </Link>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-3 flex flex-col items-center justify-center py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#1a9c4b]"
          >
            <MessageCircle className="h-4 w-4 mb-0.5" />
            WhatsApp
          </a>
        ) : (
          <Link
            to={buildLocalizedPath(lang, '/contact')}
            className="col-span-3 flex flex-col items-center justify-center py-1.5 text-[10px] font-bold uppercase tracking-wide text-olive-700"
          >
            <MessageCircle className="h-4 w-4 mb-0.5" />
            Contact
          </Link>
        )}
      </div>
    </div>
  );
}
