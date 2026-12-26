import { useQuery } from '@tanstack/react-query';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { SupportedLanguage } from '@/lib/i18n';
import type { PricingBasis } from '@/lib/currency';
import { getPageDefaults } from '@/lib/pageDefinitions';
import {
  DEMO_ARTICLES,
  DEMO_DESTINATIONS,
  DEMO_FAQS,
  DEMO_TOURS,
  type DemoArticle,
  type DemoDestination,
  type DemoFaq,
  type DemoItineraryDay,
  type DemoTour,
} from '@/data/demoContent';

export interface PublicSiteSettings {
  contact_email: string;
  whatsapp_number: string;
  office_address: string;
  legal_entity_name: string;
  hero_headline: string;
  hero_script_line: string;
  hero_subheadline: string;
  hero_image_url: string;
  about_story: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
  seo_default_title: string;
  seo_default_description: string;
  ga_measurement_id: string;
  isLiveConfigured: boolean;
}

const DEFAULT_SETTINGS: PublicSiteSettings = {
  contact_email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
  whatsapp_number: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '255678012692',
  office_address: 'Arusha, Tanzania',
  legal_entity_name: 'Bunda Missionary Tours',
  hero_headline: 'DISCOVER TANZANIA',
  hero_script_line: 'Experience Africa',
  hero_subheadline:
    'Thoughtfully crafted wildlife safaris, Zanzibar island escapes, and Mount Kilimanjaro expeditions planned from our base in Arusha, Tanzania.',
  hero_image_url:
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85',
  about_story: '',
  instagram_url: '',
  facebook_url: '',
  youtube_url: '',
  seo_default_title: 'Bunda Missionary Tours | Tanzania Safaris & Zanzibar Experiences',
  seo_default_description:
    'Bunda Missionary Tours — Arusha-based Tanzania safari, Kilimanjaro trekking, and tailor-made African travel experiences.',
  ga_measurement_id: (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '',
  isLiveConfigured: false,
};

export function usePublicSiteSettings() {
  return useQuery<PublicSiteSettings>({
    queryKey: ['public-site-settings'],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) return DEFAULT_SETTINGS;
      const { data, error } = await supabase
        .from('site_settings')
        .select('key, value')
        .eq('is_public', true);
      if (error || !data || data.length === 0) return DEFAULT_SETTINGS;

      const merged: PublicSiteSettings = { ...DEFAULT_SETTINGS, isLiveConfigured: true };
      for (const row of data) {
        const val = row.value as Record<string, unknown> | null;
        if (!val) continue;
        if (row.key === 'general' || row.key === 'seo' || row.key === 'homepage') {
          for (const [k, v] of Object.entries(val)) {
            if (typeof v === 'string' && v.trim() !== '' && k in merged) {
              (merged as unknown as Record<string, unknown>)[k] = v.trim();
            }
          }
        } else if (typeof val.text === 'string' && val.text.trim() !== '' && row.key in merged) {
          (merged as unknown as Record<string, unknown>)[row.key] = val.text.trim();
        }
      }
      return merged;
    },
  });
}

export interface LiveTour extends Omit<DemoTour, 'isDemo' | 'categorySlug' | 'tierLabel'> {
  categorySlug: string;
  tierLabel?: string;
  isDemo: boolean;
}

function pickTranslation<T extends { language_code: string }>(
  list: T[] | null | undefined,
  lang: SupportedLanguage
): T | undefined {
  if (!list || list.length === 0) return undefined;
  return list.find((t) => t.language_code === lang) || list.find((t) => t.language_code === 'en') || list[0];
}

export function usePublicTours(lang: SupportedLanguage) {
  return useQuery<{ tours: LiveTour[]; isLive: boolean }>({
    queryKey: ['public-tours', lang],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) {
        return { tours: DEMO_TOURS, isLive: false };
      }

      const { data, error } = await supabase
        .from('tours')
        .select(
          `
          id, slug, duration_days, duration_nights, starting_location, tour_type,
          price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured,
          tour_categories(slug, name),
          media:cover_image_id(public_url),
          tour_translations(language_code, title, short_description, full_description, highlights, included_services, excluded_services),
          tour_itinerary_days(day_number, destination_label, accommodation_label, meals, transportation, translations)
        `
        )
        .eq('status', 'published')
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return { tours: DEMO_TOURS, isLive: false };
      }

      const mapped: LiveTour[] = data.map((row) => {
        const trs = row.tour_translations as {
          language_code: string;
          title: string;
          short_description: string | null;
          full_description: string | null;
          highlights: string[];
          included_services: string[];
          excluded_services: string[];
        }[];
        const tr = pickTranslation(trs, lang);
        const cat = row.tour_categories as { slug?: string; name?: string } | null;
        const cover = row.media as { public_url?: string } | null;
        const rawDays = (row.tour_itinerary_days as {
          day_number: number;
          destination_label: string | null;
          accommodation_label: string | null;
          meals: string | null;
          transportation: string | null;
          translations: Record<string, { title?: string; description?: string }> | null;
        }[]) || [];

        const itinerary: DemoItineraryDay[] = rawDays
          .sort((a, b) => a.day_number - b.day_number)
          .map((d) => {
            const loc = d.translations?.[lang] || d.translations?.en || {};
            return {
              dayNumber: d.day_number,
              title: loc.title || `Day ${d.day_number}`,
              destination: d.destination_label || 'Tanzania',
              description: loc.description || '',
              activities: [],
              accommodation: d.accommodation_label || 'Confirmed in quotation',
              meals: d.meals || 'Per itinerary',
              transport: d.transportation || 'Private transfer',
            };
          });

        const destSummary =
          itinerary.length > 0
            ? Array.from(new Set(itinerary.map((d) => d.destination).filter(Boolean)))
                .slice(0, 3)
                .join(' · ')
            : row.starting_location || 'Tanzania & Zanzibar';

        return {
          id: row.id,
          slug: row.slug,
          title: tr?.title || row.slug,
          tierLabel: row.tour_type || cat?.name || 'Tailor-Made',
          categorySlug: cat?.slug || 'wildlife-safaris',
          categoryLabel: cat?.name || 'Safari Experience',
          destination: destSummary,
          destinations: [],
          startingLocation: row.starting_location || 'Zanzibar',
          tourType: row.tour_type || 'Private Customizable Journey',
          days: row.duration_days,
          nights: row.duration_nights,
          minTravelers: row.min_travelers || 1,
          maxTravelers: row.max_travelers || 8,
          shortDescription: tr?.short_description || '',
          fullDescription: tr?.full_description || tr?.short_description || '',
          coverImage:
            cover?.public_url ||
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80',
          galleryImages: cover?.public_url ? [cover.public_url] : [],
          price: row.price !== null ? Number(row.price) : null,
          currency: (row.currency_code as 'USD' | 'EUR' | 'TZS') || 'USD',
          pricingBasis: (row.pricing_basis as PricingBasis) || 'custom_quote',
          highlights: tr?.highlights || [],
          included: tr?.included_services || [],
          excluded: tr?.excluded_services || [],
          itinerary,
          featured: Boolean(row.is_featured),
          isDemo: false,
        };
      });

      return { tours: mapped, isLive: true };
    },
  });
}

export interface LiveDestination extends Omit<DemoDestination, 'isDemo'> {
  isDemo: boolean;
}

export function usePublicDestinations(lang: SupportedLanguage) {
  return useQuery<{ destinations: LiveDestination[]; isLive: boolean }>({
    queryKey: ['public-destinations', lang],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) {
        return { destinations: DEMO_DESTINATIONS, isLive: false };
      }

      const { data, error } = await supabase
        .from('destinations')
        .select(
          `
          id, slug, country_region,
          media:main_image_id(public_url),
          destination_translations(language_code, name, summary, description, travel_info, activities)
        `
        )
        .eq('status', 'published')
        .order('sort_order', { ascending: true });

      if (error || !data || data.length === 0) {
        return { destinations: DEMO_DESTINATIONS, isLive: false };
      }

      const mapped: LiveDestination[] = data.map((row) => {
        const trs = row.destination_translations as {
          language_code: string;
          name: string;
          summary: string | null;
          description: string | null;
          travel_info: string | null;
          activities: string[];
        }[];
        const tr = pickTranslation(trs, lang);
        const img = row.media as { public_url?: string } | null;

        return {
          id: row.id,
          slug: row.slug,
          name: tr?.name || row.slug,
          region: row.country_region || 'Tanzania',
          summary: tr?.summary || '',
          description: tr?.description || tr?.summary || '',
          mainImage:
            img?.public_url ||
            'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
          galleryImages: img?.public_url ? [img.public_url] : [],
          activities: tr?.activities || [],
          bestTimeToVisit: tr?.travel_info || 'Year-round; dry season June–October.',
          gettingThere: 'Accessible via regional flights or overland safari transfer.',
          isDemo: false,
        };
      });

      return { destinations: mapped, isLive: true };
    },
  });
}

export interface LiveFaq extends Omit<DemoFaq, 'isDemo'> {
  isDemo: boolean;
}

export function usePublicFaqs(lang: SupportedLanguage) {
  return useQuery<{ faqs: LiveFaq[]; isLive: boolean }>({
    queryKey: ['public-faqs', lang],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) {
        return { faqs: DEMO_FAQS, isLive: false };
      }
      const { data, error } = await supabase
        .from('faqs')
        .select('id, category, language_code, question, answer')
        .eq('is_published', true)
        .order('sort_order', { ascending: true });

      if (error || !data || data.length === 0) {
        return { faqs: DEMO_FAQS, isLive: false };
      }

      const langMatches = data.filter((f) => f.language_code === lang);
      const chosen = langMatches.length > 0 ? langMatches : data.filter((f) => f.language_code === 'en');
      const finalRows = chosen.length > 0 ? chosen : data;

      return {
        faqs: finalRows.map((f) => ({
          id: f.id,
          category: f.category,
          question: f.question,
          answer: f.answer,
          isDemo: false,
        })),
        isLive: true,
      };
    },
  });
}

export interface LiveArticle extends Omit<DemoArticle, 'isDemo'> {
  isDemo: boolean;
}

export function usePublicArticles(lang: SupportedLanguage) {
  return useQuery<{ articles: LiveArticle[]; isLive: boolean }>({
    queryKey: ['public-articles', lang],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) {
        return { articles: DEMO_ARTICLES, isLive: false };
      }
      const { data, error } = await supabase
        .from('articles')
        .select(
          `
          id, slug, category,
          media:cover_image_id(public_url),
          article_translations(language_code, title, excerpt, body)
        `
        )
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return { articles: DEMO_ARTICLES, isLive: false };
      }

      return {
        articles: data.map((row) => {
          const trs = row.article_translations as {
            language_code: string;
            title: string;
            excerpt: string | null;
            body: string | null;
          }[];
          const tr = pickTranslation(trs, lang);
          const img = row.media as { public_url?: string } | null;
          const bodyParagraphs = (tr?.body || '')
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean);

          return {
            id: row.id,
            slug: row.slug,
            title: tr?.title || row.slug,
            category: row.category || 'Travel Journal',
            readTime: `${Math.max(2, Math.ceil(bodyParagraphs.join(' ').split(' ').length / 180))} min read`,
            excerpt: tr?.excerpt || bodyParagraphs[0] || '',
            body: bodyParagraphs.length > 0 ? bodyParagraphs : [tr?.excerpt || ''],
            coverImage:
              img?.public_url ||
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
            isDemo: false,
          };
        }),
        isLive: true,
      };
    },
  });
}

export interface LiveMediaItem {
  id: string;
  category: string;
  title: string;
  note: string;
  src: string;
  isOriginal: boolean;
}

export function usePublicMedia() {
  return useQuery<{ items: LiveMediaItem[]; isLive: boolean }>({
    queryKey: ['public-media'],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) {
        return { items: [], isLive: false };
      }
      const { data, error } = await supabase
        .from('media')
        .select('id, file_name, alt_text, category, public_url, media_type, is_original_client_asset')
        .eq('storage_bucket', 'public-media')
        .eq('media_type', 'image')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return { items: [], isLive: false };
      }

      return {
        items: data
          .filter((m) => Boolean(m.public_url))
          .map((m) => ({
            id: m.id,
            category: m.category ? m.category.charAt(0).toUpperCase() + m.category.slice(1) : 'Safari',
            title: m.alt_text || m.file_name,
            note: m.is_original_client_asset
              ? 'Original Bunda Missionary Tours photography'
              : 'Supplementary travel photography',
            src: m.public_url as string,
            isOriginal: Boolean(m.is_original_client_asset),
          })),
        isLive: true,
      };
    },
  });
}

export interface LiveTestimonial {
  id: string;
  author_name: string;
  author_country: string | null;
  quote: string;
  travel_date: string | null;
}

export function usePublicTestimonials() {
  return useQuery<LiveTestimonial[]>({
    queryKey: ['public-testimonials'],
    queryFn: async () => {
      if (!isSupabaseConfigured || !supabase) return [];
      const { data, error } = await supabase
        .from('testimonials')
        .select('id, author_name, author_country, quote, travel_date')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (error || !data) return [];
      return data;
    },
  });
}

export function usePageContent(pageId: string) {
  return useQuery<Record<string, string>>({
    queryKey: ['public-page-content', pageId],
    queryFn: async () => {
      const defaults = getPageDefaults(pageId);
      if (!isSupabaseConfigured || !supabase) return defaults;
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', `page_${pageId}`)
        .eq('is_public', true)
        .maybeSingle();
      if (error || !data?.value) return defaults;
      return { ...defaults, ...(data.value as Record<string, string>) };
    },
  });
}
