import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/marketing/ScrollReveal';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { usePublicSiteSettings, usePublicTours } from '@/hooks/usePublicContent';
import { cn } from '@/lib/utils';

const TRAVELERS = ['Just me', 'Two of us', 'My family', 'A group of friends'] as const;
const CHAPTERS = [
  { id: 'plains', label: 'The plains', phrase: 'golden plains and wildlife in the Serengeti and Ngorongoro' },
  { id: 'mountain', label: 'The mountain', phrase: 'a guided climb up Mount Kilimanjaro' },
  { id: 'island', label: 'The island', phrase: 'turquoise Indian Ocean beaches and Stone Town in Zanzibar' },
  { id: 'culture', label: 'Local culture', phrase: 'Swahili spice farms and authentic cultural encounters' },
] as const;
const DURATIONS = ['A few days', 'About a week', 'Ten days or so', 'Two weeks'] as const;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export function HomeTripDraftBuilder({ lang }: { lang: SupportedLanguage }) {
  const [who, setWho] = useState<string>('Two of us');
  const [selectedChapters, setSelectedChapters] = useState<string[]>(['plains', 'island']);
  const [duration, setDuration] = useState<string>('About a week');
  const [month, setMonth] = useState<string>('Not sure yet');
  const { data: toursData } = usePublicTours(lang);
  const { data: settings } = usePublicSiteSettings();
  const liveTours = toursData?.tours ?? [];

  const toggleChapter = (id: string) => {
    setSelectedChapters((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const draftSentence = useMemo(() => {
    const whenText = month === 'Not sure yet' ? 'whenever the time is right' : `in ${month}`;
    const phrases = CHAPTERS.filter((c) => selectedChapters.includes(c.id)).map((c) => c.phrase);
    const joined =
      phrases.length === 1
        ? phrases[0]
        : `${phrases.slice(0, -1).join(', ')} and ${phrases[phrases.length - 1]}`;
    const capitalizedJoined = joined.charAt(0).toUpperCase() + joined.slice(1);
    return `${who}, for ${duration.toLowerCase()}, ${whenText}. ${capitalizedJoined}.`;
  }, [who, selectedChapters, duration, month]);

  const seasonalNote = useMemo(() => {
    if (['Jun', 'Jul', 'Aug', 'Sep', 'Oct'].includes(month)) {
      return `${month} falls in Tanzania’s dry season — crisp skies, prime wildlife viewing, and clear coastal weather in Zanzibar.`;
    }
    if (['Jan', 'Feb', 'Mar'].includes(month)) {
      return `${month} brings warm Indian Ocean waters in Zanzibar and southern Serengeti calving season.`;
    }
    if (['Apr', 'May', 'Nov'].includes(month)) {
      return `${month} is part of the lush green season — quieter parks, dramatic skies, and strong value.`;
    }
    return 'June to October is dry and ideal for wildlife. December to February is warm and vibrant in Zanzibar and the southern plains.';
  }, [month]);

  const recommendedTour = useMemo(() => {
    if (liveTours.length === 0) return null;
    if (selectedChapters.includes('mountain')) {
      return liveTours.find((t) => t.categorySlug === 'mountain-trekking') || liveTours[0];
    }
    if (selectedChapters.includes('plains') && selectedChapters.includes('island')) {
      return liveTours.find((t) => t.categorySlug === 'safari-zanzibar') || liveTours[0];
    }
    if (selectedChapters.includes('island')) {
      return liveTours.find((t) => t.categorySlug === 'zanzibar-holidays') || liveTours[0];
    }
    return liveTours.find((t) => t.categorySlug === 'wildlife-safaris') || liveTours[0];
  }, [selectedChapters, liveTours]);

  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello Bunda Missionary Tours, here is my trip draft: ${draftSentence}`
      )}`
    : buildLocalizedPath(lang, '/contact');

  return (
    <section className="relative bg-olive-700 african-motif-overlay text-ivory py-20 lg:py-28 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Interactive Controls */}
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <h2 className="editorial-heading-lg text-white">Design Your Journey</h2>
              <p className="font-script text-3xl sm:text-4xl text-ivory-100">
                Four answers, one first draft
              </p>
              <p className="text-sm text-ivory-200/80 pt-1">
                Tap your choices. Your personal trip draft fills itself in, and you can send it
                straight to our Zanzibar team.
              </p>
            </div>

            {/* Who */}
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-editorial text-ivory-200/80">
                Who is travelling?
              </p>
              <div className="flex flex-wrap gap-2">
                {TRAVELERS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setWho(opt)}
                    className={cn(
                      'px-4 py-2.5 text-xs font-medium border transition-colors',
                      who === opt
                        ? 'bg-gold-400 border-gold-400 text-white font-semibold'
                        : 'border-white/25 bg-olive-800/40 text-ivory-100 hover:border-gold-300'
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* What */}
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-editorial text-ivory-200/80">
                What goes into your journey?{' '}
                <span className="normal-case font-normal opacity-75">Pick any</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {CHAPTERS.map((ch) => {
                  const active = selectedChapters.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => toggleChapter(ch.id)}
                      className={cn(
                        'px-4 py-2.5 text-xs font-medium border transition-colors',
                        active
                          ? 'bg-gold-400 border-gold-400 text-white font-semibold'
                          : 'border-white/25 bg-olive-800/40 text-ivory-100 hover:border-gold-300'
                      )}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration */}
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-editorial text-ivory-200/80">
                How long do you have?
              </p>
              <div className="flex flex-wrap gap-2">
                {DURATIONS.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setDuration(dur)}
                    className={cn(
                      'px-4 py-2.5 text-xs font-medium border transition-colors',
                      duration === dur
                        ? 'bg-gold-400 border-gold-400 text-white font-semibold'
                        : 'border-white/25 bg-olive-800/40 text-ivory-100 hover:border-gold-300'
                    )}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>

            {/* Month */}
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-editorial text-ivory-200/80">
                When would you come?
              </p>
              <div className="grid grid-cols-6 gap-2">
                {MONTHS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonth(m)}
                    className={cn(
                      'py-2 text-xs font-medium border transition-colors text-center',
                      month === m
                        ? 'bg-gold-400 border-gold-400 text-white font-semibold'
                        : 'border-white/25 bg-olive-800/40 text-ivory-100 hover:border-gold-300'
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMonth('Not sure yet')}
                className={cn(
                  'w-full py-2.5 text-xs font-semibold border transition-colors',
                  month === 'Not sure yet'
                    ? 'bg-gold-400 border-gold-400 text-white'
                    : 'border-white/25 bg-olive-800/40 text-ivory-100 hover:border-gold-300'
                )}
              >
                Not sure yet
              </button>
            </div>
          </ScrollReveal>

          {/* Right Live Travel-Journal Draft Sheet */}
          <ScrollReveal direction="right" delay={0.12} className="lg:col-span-6">
            <div className="bg-ivory-100 text-charcoal p-7 sm:p-10 shadow-2xl space-y-7">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-editorial text-charcoal-400 border-b border-ivory-300 pb-3">
                <span>Bunda Missionary Tours</span>
                <span>First Draft · Zanzibar</span>
              </div>

              {/* Handwritten Draft on Lined Paper */}
              <div
                className="font-script text-2xl sm:text-3xl leading-[1.6] text-charcoal-900 py-2"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 43px, rgba(142,107,36,0.18) 44px)',
                }}
              >
                {draftSentence}
              </div>

              <div className="space-y-1.5 pt-2">
                <p className="text-[10px] font-bold uppercase tracking-editorial text-gold-600">
                  A Note From Zanzibar
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal-600">
                  {seasonalNote}
                </p>
              </div>

              {/* Matching Sample Itinerary Card */}
              {recommendedTour && (
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-editorial text-gold-600">
                    A Journey to Start From
                  </p>
                  <Link
                    to={buildLocalizedPath(lang, `/safaris/${recommendedTour.slug}`)}
                    className="flex items-center gap-4 bg-white border border-ivory-300 p-3 hover:border-gold-400 transition-colors"
                  >
                    <img
                      src={recommendedTour.coverImage}
                      alt={recommendedTour.title}
                      className="h-16 w-20 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-charcoal-900 truncate">
                        {recommendedTour.title}
                      </p>
                      <p className="text-xs text-charcoal-500">
                        {recommendedTour.days} days · {recommendedTour.destination}
                      </p>
                    </div>
                  </Link>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  asChild
                  variant="gold"
                  className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold px-6"
                  size="lg"
                >
                  <Link to={buildLocalizedPath(lang, '/tailor-made')}>
                    Send This Draft to Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                {whatsappNumber ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widecaps text-charcoal-800 hover:text-olive-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                ) : (
                  <Link
                    to={buildLocalizedPath(lang, '/contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widecaps text-charcoal-800 hover:text-olive-700"
                  >
                    Ask Our Team
                  </Link>
                )}
              </div>

              <p className="text-[11px] text-charcoal-400">
                Free to ask. Nothing is booked until you approve your custom quotation.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
