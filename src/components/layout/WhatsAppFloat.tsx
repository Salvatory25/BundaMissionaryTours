import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicSiteSettings } from '@/hooks/usePublicContent';

interface WhatsAppFloatProps {
  lang: SupportedLanguage;
  prefillMessage?: string;
}

export function WhatsAppFloat({
  lang,
  prefillMessage = 'Hello Bunda Missionary Tours, I would like to inquire about a trip to Tanzania / Zanzibar.',
}: WhatsAppFloatProps) {
  const [showTop, setShowTop] = useState(false);
  const { data: settings } = usePublicSiteSettings();
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(prefillMessage)}`
    : null;

  return (
    <div className="flex fixed bottom-4 left-4 md:bottom-5 md:left-5 z-40 items-center gap-2">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Bunda Missionary Tours"
          className="flex h-12 w-12 md:h-11 md:w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-95 transition"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      ) : (
        <Link
          to={buildLocalizedPath(lang, '/contact')}
          aria-label="Contact Bunda Missionary Tours"
          title="Contact Bunda Missionary Tours"
          className="flex h-12 w-12 md:h-11 md:w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-95 transition"
        >
          <MessageCircle className="h-5 w-5" />
        </Link>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="hidden sm:flex h-10 w-10 items-center justify-center bg-espresso-900 text-white shadow-lg hover:bg-olive-700 transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
