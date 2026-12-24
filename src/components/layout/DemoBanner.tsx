import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Info, X } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase';

/**
 * Displays a transparent preview notice when running without live Supabase client data
 * so sample/placeholder content is never mistaken for verified production business claims.
 */
export function DemoBanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(false);

  if (isSupabaseConfigured || dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      className="bg-forest-950 text-ivory-200 border-b border-gold-400/20 px-4 py-2 text-xs"
    >
      <div className="container flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-gold-400" />
          <p className="leading-snug">{t('common.demoNotice')}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss preview notice"
          className="text-ivory-300 hover:text-ivory transition-colors p-1"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
