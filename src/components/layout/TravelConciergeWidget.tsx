import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  cta?: { label: string; to: string };
}

const QUICK_PROMPTS = [
  'Plan a Safari & Zanzibar trip',
  'Best time to visit Tanzania',
  'Mount Kilimanjaro routes',
  'How do quotations & booking work?',
];

function buildGroundedLocalReply(
  input: string,
  lang: SupportedLanguage
): { text: string; cta?: { label: string; to: string } } {
  const q = input.toLowerCase();

  if (q.includes('zanzibar') || q.includes('beach') || q.includes('spice') || q.includes('stone town')) {
    return {
      text: 'Bunda Missionary Tours is based right in Zanzibar. We arrange Stone Town heritage walks, spice plantation tours, dhow sailing, coastal retreats, and direct bush-to-beach combinations with mainland safaris.',
      cta: { label: 'Explore Zanzibar Experiences', to: buildLocalizedPath(lang, '/zanzibar') },
    };
  }
  if (q.includes('kilimanjaro') || q.includes('climb') || q.includes('trek') || q.includes('mountain')) {
    return {
      text: 'We arrange guided Mount Kilimanjaro expeditions via Lemosho (7–8 days), Machame (6–7 days), and Rongai (6–7 days), with gradual acclimatization and optional post-climb relaxation in Zanzibar.',
      cta: { label: 'View Kilimanjaro Routes', to: buildLocalizedPath(lang, '/kilimanjaro') },
    };
  }
  if (q.includes('when') || q.includes('time') || q.includes('month') || q.includes('season') || q.includes('weather')) {
    return {
      text: 'June–October offers dry savannah skies and classic wildlife viewing across northern parks and Zanzibar. January–February brings warm beaches in Zanzibar and southern Serengeti calving season.',
      cta: { label: 'Open Travel Information', to: buildLocalizedPath(lang, '/travel-info') },
    };
  }
  if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('book') || q.includes('pay')) {
    return {
      text: 'Every journey is quoted transparently in USD, EUR, or TZS based on your exact dates, group size, and preferred lodges. Share your travel details and our Arusha team will prepare a custom itemized proposal before anything is confirmed.',
      cta: { label: 'Start Custom Inquiry', to: buildLocalizedPath(lang, '/tailor-made') },
    };
  }
  return {
    text: 'Karibu! From our base in Arusha, Tanzania, Bunda Missionary Tours crafts private wildlife safaris (Serengeti, Ngorongoro, Tarangire), Zanzibar island stays, Kilimanjaro climbs, and cultural journeys. Would you like to leave your email and dates so our team can send a personal itinerary?',
    cta: { label: 'Plan Your Journey', to: buildLocalizedPath(lang, '/tailor-made') },
  };
}

export function TravelConciergeWidget({ lang }: { lang: SupportedLanguage }) {
  const [open, setOpen] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [leadMode, setLeadMode] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSavedRef, setLeadSavedRef] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Karibu to Bunda Missionary Tours in Arusha, Tanzania! I can help you explore Tanzania safaris, Zanzibar holidays, Kilimanjaro treks, or connect you directly with our local travel planners.',
    },
  ]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.functions.invoke('ai-concierge', {
          body: { message: trimmed, language: lang },
        });
        if (!error && data?.reply) {
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: String(data.reply),
              cta: data.ctaPath
                ? { label: data.ctaLabel || 'Explore', to: buildLocalizedPath(lang, data.ctaPath) }
                : undefined,
            },
          ]);
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fallback cleanly to grounded Bunda responder
    }

    const fallback = buildGroundedLocalReply(trimmed, lang);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: fallback.text,
        cta: fallback.cta,
      },
    ]);
    setLoading(false);
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.includes('@')) return;

    const historyNote = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text)
      .join(' | ');

    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.functions.invoke('submit-inquiry', {
        body: {
          fullName: leadName.trim(),
          email: leadEmail.trim(),
          country: 'Concierge Chat',
          experiences: ['Concierge Lead'],
          specialRequests: historyNote || 'Requested callback from Travel Concierge widget.',
          language: lang,
        },
      });
      setLeadSavedRef(data?.reference_code || 'Received');
    } else {
      setLeadSavedRef('Preview Mode');
    }
    setLeadMode(false);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-5 md:right-5 z-50 flex flex-col items-end gap-3">
      {/* Welcome Teaser Bubble (desktop only so mobile scrolling stays unobstructed) */}
      <AnimatePresence>
        {!open && !teaserDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="hidden sm:block relative max-w-[300px] bg-white border border-ivory-300 p-4 pr-8 shadow-xl text-xs leading-relaxed text-charcoal-700 cursor-pointer"
            onClick={() => setOpen(true)}
          >
            <button
              type="button"
              aria-label="Dismiss welcome message"
              onClick={(e) => {
                e.stopPropagation();
                setTeaserDismissed(true);
              }}
              className="absolute right-2 top-2 p-1 text-charcoal-400 hover:text-charcoal-800"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <p>
              Thanks for visiting Bunda Missionary Tours. If you’d like help planning a safari,
              Kilimanjaro climb, or Zanzibar holiday, our team &amp; concierge are here to guide
              you.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-2.5rem)] max-w-[370px] bg-white border border-ivory-300 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-olive-700 text-ivory px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/bunda-logo.png"
                  alt="Bunda Missionary Tours"
                  className="h-8 w-8 object-contain"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widecaps text-white flex items-center gap-1">
                    Bunda Travel Concierge
                    <Sparkles className="h-3 w-3 text-gold-300" />
                  </p>
                  <p className="text-[10px] text-ivory-200/80">Arusha · Tanzania</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge"
                className="p-1 text-ivory-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-ivory-100/60 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  <div
                    className={
                      m.role === 'user'
                        ? 'max-w-[82%] bg-olive-700 text-white px-3.5 py-2.5 leading-relaxed'
                        : 'max-w-[88%] bg-white border border-ivory-300 text-charcoal-800 px-3.5 py-2.5 leading-relaxed space-y-2'
                    }
                  >
                    <p>{m.text}</p>
                    {m.cta && (
                      <Link
                        to={m.cta.to}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widecaps text-gold-600 hover:text-olive-700"
                      >
                        {m.cta.label}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <p className="text-[11px] text-charcoal-400 italic">Concierge is typing...</p>
              )}

              {leadSavedRef && (
                <div className="bg-olive-50 border border-olive-200 p-3 text-olive-900">
                  Thank you! Your inquiry ({leadSavedRef}) has been sent to our Arusha team.
                </div>
              )}
            </div>

            {/* Quick Prompts or Lead Capture */}
            {leadMode ? (
              <form onSubmit={handleLeadSubmit} className="p-3.5 border-t border-ivory-300 bg-white space-y-2.5">
                <p className="text-[11px] font-semibold text-charcoal-800">
                  Leave your contact details for a custom proposal:
                </p>
                <Input
                  required
                  placeholder="Your full name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="h-9 text-xs"
                />
                <Input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="h-9 text-xs"
                />
                <div className="flex gap-2">
                  <Button type="submit" variant="gold" size="sm" className="flex-1 bg-gold-400 text-white border-gold-400">
                    Send to Arusha Team
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setLeadMode(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <>
                <div className="px-3.5 py-2 border-t border-ivory-200 bg-white flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-[10px] border border-ivory-300 bg-ivory-100 hover:border-gold-400 text-charcoal-700 px-2.5 py-1 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLeadMode(true)}
                    className="text-[10px] border border-gold-400 bg-gold-50 text-gold-600 font-semibold px-2.5 py-1 hover:bg-gold-100 transition-colors"
                  >
                    + Request Personal Callback
                  </button>
                </div>

                <form
                  onSubmit={handleChatSubmit}
                  className="p-3 border-t border-ivory-300 bg-white flex items-center gap-2"
                >
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about safaris, Zanzibar, dates..."
                    className="h-9 text-xs"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={loading}
                    className="h-9 w-9 shrink-0 bg-olive-700 hover:bg-olive-800 text-white"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Launcher Button with Unread Indicator */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close travel concierge' : 'Open Bunda travel concierge'}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-olive-700 hover:bg-olive-800 text-white shadow-xl border-2 border-white/20 transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-600 text-[10px] font-bold text-white shadow">
            1
          </span>
        )}
      </button>
    </div>
  );
}
