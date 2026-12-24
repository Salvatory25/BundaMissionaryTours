import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, MapPin, Pause, Play, Tent, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/marketing/ScrollReveal';
import { WavyUnderline } from '@/components/marketing/WavyUnderline';
import { buildLocalizedPath, type SupportedLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface MigrationMonth {
  short: string;
  initial: string;
  full: string;
  tag: string;
  location: string;
  summary: string;
  pinX: number;
  pinY: number;
  highlights: { title: string; body: string }[];
}

const MIGRATION_MONTHS: MigrationMonth[] = [
  {
    short: 'JAN',
    initial: 'J',
    full: 'JANUARY',
    tag: 'Calving begins',
    location: 'Southern Serengeti & Ndutu',
    summary: 'Herds gather on the mineral-rich short-grass plains of Ndutu as the calving season begins.',
    pinX: 92,
    pinY: 71,
    highlights: [
      { title: 'Southern Plains', body: 'Open savannahs make wildlife viewing unobstructed and dramatic.' },
      { title: 'Predator Activity', body: 'Big cats closely follow the gathering wildebeest herds.' },
      { title: 'Warm Zanzibar Coast', body: 'Sunny Indian Ocean weather pairs effortlessly after safari.' },
    ],
  },
  {
    short: 'FEB',
    initial: 'F',
    full: 'FEBRUARY',
    tag: 'Peak calving',
    location: 'Ndutu & Southern Plains',
    summary: 'Thousands of calves are born across the southern Serengeti plains in a remarkable wildlife spectacle.',
    pinX: 86,
    pinY: 74,
    highlights: [
      { title: 'Peak Calving', body: 'One of the most photogenic months on the Ndutu plains.' },
      { title: 'Lush Green Scenery', body: 'Clear mornings and emerald backdrops across Ngorongoro.' },
      { title: 'Ideal Beach Pairing', body: 'Dry, warm days on Zanzibar’s northern and eastern beaches.' },
    ],
  },
  {
    short: 'MAR',
    initial: 'M',
    full: 'MARCH',
    tag: 'Calving ends',
    location: 'Southern & Central Serengeti',
    summary: 'Young calves gain strength as the herds begin drifting northwest toward central Seronera.',
    pinX: 78,
    pinY: 69,
    highlights: [
      { title: 'Growing Herds', body: 'Massive columns prepare to move north across central plains.' },
      { title: 'Fewer Vehicles', body: 'Quieter camps before the long rains arrive.' },
      { title: 'Great Value', body: 'Shoulder-season lodge availability across the northern circuit.' },
    ],
  },
  {
    short: 'APR',
    initial: 'A',
    full: 'APRIL',
    tag: 'Moving northwest',
    location: 'Moru Kopjes & Central Serengeti',
    summary: 'Long rains refresh the savannah as long columns traverse Moru Kopjes and central Serengeti.',
    pinX: 73,
    pinY: 59,
    highlights: [
      { title: 'Emerald Savannah', body: 'Dramatic cloud formations and vivid photography.' },
      { title: 'Uncrowded Parks', body: 'Peaceful private sightings across central Seronera.' },
      { title: 'Resident Wildlife', body: 'Lions, leopards, and elephants remain active year-round.' },
    ],
  },
  {
    short: 'MAY',
    initial: 'M',
    full: 'MAY',
    tag: 'Rutting season',
    location: 'Central to Western Corridor',
    summary: 'Herds stretch in miles-long columns toward the Grumeti River and Western Corridor.',
    pinX: 63,
    pinY: 51,
    highlights: [
      { title: 'Western Corridor', body: 'Dramatic herd columns crossing wooded savannahs.' },
      { title: 'End of Rains', body: 'Skies begin clearing toward late May.' },
      { title: 'Quieter Camps', body: 'Intimate bush atmosphere ahead of peak dry season.' },
    ],
  },
  {
    short: 'JUN',
    initial: 'J',
    full: 'JUNE',
    tag: 'Grumeti crossings',
    location: 'Grumeti & Western Corridor',
    summary: 'Dry season opens with dramatic Grumeti River crossings as herds push northward.',
    pinX: 54,
    pinY: 44,
    highlights: [
      { title: 'Grumeti Crossings', body: 'First major river crossings of the dry season.' },
      { title: 'Dry Clear Skies', body: 'Crisp mornings and sunny afternoons across Tanzania.' },
      { title: 'Zanzibar Dry Season', body: 'Cooler, breezy coastal days return to Zanzibar.' },
    ],
  },
  {
    short: 'JUL',
    initial: 'J',
    full: 'JULY',
    tag: 'Heading north',
    location: 'Northern Serengeti & Kogatende',
    summary: 'Herds arrive in the northern Serengeti, gathering along the banks of the Mara River.',
    pinX: 69,
    pinY: 34,
    highlights: [
      { title: 'Northward Push', body: 'Herds concentrate around Kogatende and Lamai.' },
      { title: 'Early Mara Crossings', body: 'River crossings build momentum through July.' },
      { title: 'Peak Weather', body: 'Dry conditions across both safari parks and Zanzibar.' },
    ],
  },
  {
    short: 'AUG',
    initial: 'A',
    full: 'AUGUST',
    tag: 'Mara River crossings',
    location: 'Northern Serengeti (Mara River)',
    summary: 'Iconic Mara River crossings take place as wildebeest and zebra cross back and forth.',
    pinX: 84,
    pinY: 22,
    highlights: [
      { title: 'Mara River Drama', body: 'Peak season for river-crossing sightings.' },
      { title: 'Tarangire Elephants', body: 'Dry riverbeds draw large elephant herds in Tarangire.' },
      { title: 'Kilimanjaro & Coast', body: 'Clear summit skies and idyllic Zanzibar beaches.' },
    ],
  },
  {
    short: 'SEP',
    initial: 'S',
    full: 'SEPTEMBER',
    tag: 'In the Mara',
    location: 'Masai Mara & Northern Serengeti',
    summary: 'Continued Mara River crossings and rich predator action across the golden northern savannah.',
    pinX: 93,
    pinY: 19,
    highlights: [
      { title: 'Golden Grasslands', body: 'Classic dry-season wildlife concentrations.' },
      { title: 'Active Crossings', body: 'Herds remain spread along the northern riverbanks.' },
      { title: 'Bush-to-Beach Ideal', body: 'Direct flights link northern airstrips to Zanzibar.' },
    ],
  },
  {
    short: 'OCT',
    initial: 'O',
    full: 'OCTOBER',
    tag: 'The return south',
    location: 'Northern Serengeti',
    summary: 'As the short rains approach, herds turn south again, drifting back through the northern and eastern Serengeti.',
    pinX: 96,
    pinY: 29,
    highlights: [
      { title: 'Southbound Herds', body: 'Herds turn south as the first clouds of the short rains build.' },
      { title: 'Late Crossings', body: 'Crossings continue, watched by far fewer vehicles.' },
      { title: 'Calmer Northern Camps', body: 'Peak crowds ease while wildlife remains abundant.' },
    ],
  },
  {
    short: 'NOV',
    initial: 'N',
    full: 'NOVEMBER',
    tag: 'Moving south',
    location: 'Lobo & Eastern Serengeti',
    summary: 'Short rains turn the plains green again as herds travel steadily back toward southern grasslands.',
    pinX: 97,
    pinY: 44,
    highlights: [
      { title: 'Fresh Green Plains', body: 'Light afternoon showers refresh the savannah.' },
      { title: 'Migrating Columns', body: 'Herds stream through Lobo and eastern corridors.' },
      { title: 'Peaceful Safari Pace', body: 'Relaxed sightings with excellent lodge availability.' },
    ],
  },
  {
    short: 'DEC',
    initial: 'D',
    full: 'DECEMBER',
    tag: 'Back to the plains',
    location: 'Southern Serengeti & Ndutu',
    summary: 'Herds settle back onto the southern Serengeti plains in time for the festive travel season.',
    pinX: 95,
    pinY: 59,
    highlights: [
      { title: 'Festive Season', body: 'Warm weather ideal for family and honeymoon travel.' },
      { title: 'Southern Return', body: 'Huge herds reunite around Ndutu ahead of calving.' },
      { title: 'Zanzibar Sunshine', body: 'Vibrant coastal weather across Stone Town and beaches.' },
    ],
  },
];

export function HomeMigrationTracker({ lang }: { lang: SupportedLanguage }) {
  const [monthIdx, setMonthIdx] = useState<number>(new Date().getMonth());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setMonthIdx((prev) => (prev + 1) % 12);
    }, 2800);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = MIGRATION_MONTHS[monthIdx];

  return (
    <section id="migration-tracker" className="bg-ivory-100 py-20 lg:py-28 border-t border-ivory-300">
      <div className="container space-y-10">
        {/* Header Row */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="editorial-heading-lg text-gold-600">
              Where the Herds Are This Month
            </h2>
            <div className="inline-block">
              <p className="script-subtitle">The Great Migration, month by month</p>
              <WavyUnderline className="max-w-[260px]" />
            </div>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setPlaying((p) => !p)}
            className="bg-olive-700 hover:bg-olive-800 text-white shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause Year' : 'Play the Year'}
          </Button>
        </ScrollReveal>

        {/* 12-Month Horizontal Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 border-y border-ivory-300 bg-white">
          {MIGRATION_MONTHS.map((m, idx) => {
            const active = idx === monthIdx;
            return (
              <button
                key={m.short}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setMonthIdx(idx);
                }}
                className={cn(
                  'p-3 text-center border-r border-b lg:border-b-0 border-ivory-200 transition-colors',
                  active
                    ? 'bg-olive-700 text-white'
                    : 'hover:bg-ivory-100 text-charcoal-700'
                )}
              >
                <span className="block text-[11px] font-bold tracking-widest">{m.short}</span>
                <span
                  className={cn(
                    'block text-[10px] mt-1 leading-tight line-clamp-2',
                    active ? 'text-ivory-200' : 'text-charcoal-400'
                  )}
                >
                  {m.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Month Detail Card + Shaded-Relief Tanzania & Kenya Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 bg-white border border-ivory-300 p-7 sm:p-8 shadow-md space-y-4 z-10">
            <p className="text-[10px] font-bold uppercase tracking-editorial text-gold-600">
              {current.tag}
            </p>
            <h3 className="font-sans text-3xl font-bold text-gold-600 tracking-wide">
              {current.full}
            </h3>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-olive-700">
              <MapPin className="h-3.5 w-3.5 text-terracotta-600" />
              {current.location}
            </p>
            <p className="text-sm leading-relaxed text-charcoal-600">{current.summary}</p>
            <div className="pt-2 space-y-3">
              <Button
                asChild
                variant="gold"
                className="bg-gold-400 hover:bg-gold-500 text-white border-gold-400 font-semibold"
              >
                <Link to={buildLocalizedPath(lang, '/tailor-made')}>Plan This Trip</Link>
              </Button>
              <div>
                <Link
                  to={buildLocalizedPath(lang, '/destinations/serengeti-national-park')}
                  className="text-[11px] font-bold uppercase tracking-widecaps text-gold-600 underline underline-offset-4 hover:text-olive-700"
                >
                  Explore Serengeti National Park
                </Link>
              </div>
            </div>
          </div>

          {/* Real Shaded-Relief Northern Tanzania & Southern Kenya Map + Interactive SVG Overlay */}
          <div className="lg:col-span-8 relative overflow-hidden">
            <div className="relative aspect-[16/9] w-full select-none">
              <img
                src="/assets/serengeti-migration-terrain.jpg"
                alt="Shaded-relief topographic map of Northern Tanzania, Southern Kenya, Lake Victoria, Serengeti, Masai Mara, and Ngorongoro Crater"
                loading="lazy"
                className="h-full w-full object-cover"
              />

              <svg
                viewBox="0 0 160 90"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label={`Tanzania and Kenya Great Migration map highlighting ${current.full} in ${current.location}`}
              >
                {/* Kenya – Tanzania International Border Line */}
                <path
                  d="M 55 11 L 136 53"
                  fill="none"
                  stroke="#3E532E"
                  strokeOpacity="0.45"
                  strokeWidth="0.45"
                  strokeDasharray="1.8 1.2"
                />

                {/* Geographic Labels */}
                <text
                  x="27"
                  y="29"
                  fontSize="2.5"
                  fill="#2C4959"
                  fontWeight="700"
                  letterSpacing="0.35"
                  textAnchor="middle"
                >
                  LAKE VICTORIA
                </text>
                <text
                  x="104"
                  y="11"
                  fontSize="2.5"
                  fill="#3E532E"
                  fontWeight="700"
                  letterSpacing="0.45"
                >
                  KENYA
                </text>
                <text
                  x="114"
                  y="33"
                  fontSize="2.6"
                  fill="#3E532E"
                  fontWeight="700"
                  letterSpacing="0.45"
                >
                  TANZANIA
                </text>
                <text
                  x="102"
                  y="19"
                  fontSize="2.1"
                  fill="#24221F"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  MASAI MARA
                </text>
                <text
                  x="45"
                  y="41"
                  fontSize="2"
                  fill="#24221F"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  WESTERN CORRIDOR
                </text>
                <text
                  x="59"
                  y="63"
                  fontSize="2"
                  fill="#24221F"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  MORU KOPJES
                </text>
                <text
                  x="103"
                  y="45"
                  fontSize="2"
                  fill="#24221F"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  LOBO
                </text>
                <text
                  x="86"
                  y="81"
                  fontSize="2.1"
                  fill="#24221F"
                  fontWeight="700"
                  letterSpacing="0.2"
                  textAnchor="middle"
                >
                  NDUTU
                </text>
                <text
                  x="117"
                  y="71"
                  fontSize="2.1"
                  fill="#23301A"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  NGORONGORO
                </text>
                <text
                  x="117"
                  y="74"
                  fontSize="2.1"
                  fill="#23301A"
                  fontWeight="700"
                  letterSpacing="0.2"
                >
                  CRATER
                </text>

                {/* Great Migration Dashed Loop */}
                <path
                  d="M 92 71 C 88 75, 81 74, 78 69 C 75 64, 74 61, 73 59 C 70 55, 66 53, 63 51 C 59 48, 55 46, 54 44 C 53 40, 62 37, 69 34 C 76 30, 80 25, 84 22 C 88 19, 91 18, 93 19 C 96 20, 96 25, 96 29 C 96 34, 97 39, 97 44 C 97 50, 96 55, 95 59 C 94 64, 94 68, 92 71 Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                  strokeWidth="1.05"
                />
                <path
                  d="M 92 71 C 88 75, 81 74, 78 69 C 75 64, 74 61, 73 59 C 70 55, 66 53, 63 51 C 59 48, 55 46, 54 44 C 53 40, 62 37, 69 34 C 76 30, 80 25, 84 22 C 88 19, 91 18, 93 19 C 96 20, 96 25, 96 29 C 96 34, 97 39, 97 44 C 97 50, 96 55, 95 59 C 94 64, 94 68, 92 71 Z"
                  fill="none"
                  stroke="#24221F"
                  strokeWidth="0.65"
                  strokeDasharray="1.8 1.5"
                />

                {/* Clickable Month Nodes (J - D) */}
                {MIGRATION_MONTHS.map((m, idx) => {
                  const isActive = idx === monthIdx;
                  return (
                    <g
                      key={m.short}
                      onClick={() => {
                        setPlaying(false);
                        setMonthIdx(idx);
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={m.pinX}
                        cy={m.pinY}
                        r={isActive ? 2.8 : 1.9}
                        fill={isActive ? '#D48224' : '#FFFFFF'}
                        stroke={isActive ? '#FFFFFF' : '#3E532E'}
                        strokeWidth={isActive ? '0.6' : '0.45'}
                      />
                      <text
                        x={m.pinX}
                        y={m.pinY + 0.7}
                        fontSize={isActive ? '2.1' : '1.6'}
                        fill={isActive ? '#FFFFFF' : '#24221F'}
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {m.initial}
                      </text>
                    </g>
                  );
                })}

                {/* Smoothly Gliding Outer Glow Ring on Active Month */}
                <motion.circle
                  animate={{ cx: current.pinX, cy: current.pinY }}
                  transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                  r="4.5"
                  fill="#D48224"
                  fillOpacity="0.25"
                  pointerEvents="none"
                />
              </svg>
            </div>
            <p className="text-[10px] text-charcoal-500 text-right mt-2">
              Shaded-relief Great Migration ecosystem (Northern Tanzania &amp; Southern Kenya) — click any month node to explore.
            </p>
          </div>
        </div>

        {/* 3 Bottom Seasonal Highlight Callouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-ivory-300 pt-8">
          {current.highlights.map((h, i) => {
            const Icon = i === 0 ? Compass : i === 1 ? Waves : Tent;
            return (
              <div key={h.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/50 bg-white text-olive-700">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widecaps text-charcoal-900">
                    {h.title}
                  </h4>
                  <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">{h.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
