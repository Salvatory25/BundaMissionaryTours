import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';

const STORAGE_KEY = 'bmt_cookie_consent_v1';

interface CookieConsentBannerProps {
  lang: SupportedLanguage;
}

export function CookieConsentBanner({ lang }: CookieConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status: choice, updatedAt: new Date().toISOString() })
      );
      window.dispatchEvent(new CustomEvent('bmt:cookie-consent', { detail: choice }));
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[4.5rem] md:bottom-5 left-4 md:left-5 z-50 w-[calc(100vw-2rem)] max-w-[360px] bg-espresso-900/95 backdrop-blur-md text-ivory-100 p-5 shadow-2xl border border-white/10 space-y-4"
        >
          <div className="space-y-1.5 text-xs leading-relaxed text-ivory-200/90">
            <p>
              We use cookies to improve your experience. You can accept or decline non-essential
              cookies.
            </p>
            <Link
              to={buildLocalizedPath(lang, '/privacy-policy')}
              className="inline-block text-gold-300 underline underline-offset-4 hover:text-gold-200"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChoice('declined')}
              className="bg-gold-400 hover:bg-gold-500 text-white py-2.5 px-4 text-[11px] font-bold uppercase tracking-editorial transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="bg-gold-400 hover:bg-gold-500 text-white py-2.5 px-4 text-[11px] font-bold uppercase tracking-editorial transition-colors"
            >
              Accept
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
