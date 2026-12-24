-- =============================================================================
-- Migration 0002: Media, Tours, Itineraries, Destinations & Editorial CMS
-- Bunda Missionary Tours — PostgreSQL / Supabase
-- =============================================================================

-- 7. Media Library
CREATE TABLE public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_bucket TEXT NOT NULL DEFAULT 'public-media',
  storage_path TEXT NOT NULL UNIQUE,
  public_url TEXT,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size_bytes BIGINT NOT NULL CHECK (file_size_bytes >= 0),
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'document')),
  category TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  alt_text TEXT NOT NULL DEFAULT '',
  is_original_client_asset BOOLEAN NOT NULL DEFAULT FALSE,
  attribution TEXT,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_media_category ON public.media(category);
CREATE INDEX idx_media_tags ON public.media USING GIN(tags);

CREATE TRIGGER trg_media_updated_at
  BEFORE UPDATE ON public.media
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 8. Tour Categories
CREATE TABLE public.tour_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_tour_categories_updated_at
  BEFORE UPDATE ON public.tour_categories
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

INSERT INTO public.tour_categories (slug, name, sort_order) VALUES
  ('wildlife-safaris', 'Wildlife Safaris', 1),
  ('luxury-safaris', 'Luxury Safaris', 2),
  ('budget-safaris', 'Budget Safaris', 3),
  ('family-safaris', 'Family Safaris', 4),
  ('honeymoon-packages', 'Honeymoon Packages', 5),
  ('zanzibar-holidays', 'Zanzibar Holidays', 6),
  ('zanzibar-excursions', 'Zanzibar Excursions', 7),
  ('mountain-trekking', 'Mountain Trekking', 8),
  ('cultural-experiences', 'Cultural Experiences', 9),
  ('beach-holidays', 'Beach Holidays', 10),
  ('safari-zanzibar', 'Safari & Zanzibar Combinations', 11),
  ('tailor-made', 'Tailor-Made Tours', 12);

-- 9. Destinations
CREATE TABLE public.destinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  country_region TEXT NOT NULL DEFAULT 'Tanzania',
  main_image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  gallery_media_ids UUID[] NOT NULL DEFAULT '{}',
  latitude NUMERIC(9, 6),
  longitude NUMERIC(9, 6),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order INT NOT NULL DEFAULT 0,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_destinations_status ON public.destinations(status);

CREATE TRIGGER trg_destinations_updated_at
  BEFORE UPDATE ON public.destinations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 10. Destination Translations
CREATE TABLE public.destination_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id UUID NOT NULL REFERENCES public.destinations(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL CHECK (language_code IN ('en', 'fr', 'de')),
  name TEXT NOT NULL,
  summary TEXT,
  description TEXT,
  travel_info TEXT,
  activities TEXT[] NOT NULL DEFAULT '{}',
  seo_title TEXT,
  seo_description TEXT,
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (destination_id, language_code)
);

CREATE TRIGGER trg_destination_translations_updated_at
  BEFORE UPDATE ON public.destination_translations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 11. Activities Library
CREATE TABLE public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  destination_id UUID REFERENCES public.destinations(id) ON DELETE SET NULL,
  description TEXT,
  duration_label TEXT,
  image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_activities_updated_at
  BEFORE UPDATE ON public.activities
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 12. Accommodations Library
CREATE TABLE public.accommodations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  destination_id UUID REFERENCES public.destinations(id) ON DELETE SET NULL,
  tier TEXT CHECK (tier IN ('budget', 'mid_range', 'upper_mid_range', 'luxury', 'boutique')),
  description TEXT,
  website_url TEXT,
  image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_accommodations_updated_at
  BEFORE UPDATE ON public.accommodations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 13. Tours
CREATE TABLE public.tours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  category_id UUID REFERENCES public.tour_categories(id) ON DELETE SET NULL,
  cover_image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  gallery_media_ids UUID[] NOT NULL DEFAULT '{}',
  destination_ids UUID[] NOT NULL DEFAULT '{}',
  duration_days INT NOT NULL CHECK (duration_days > 0),
  duration_nights INT NOT NULL CHECK (duration_nights >= 0),
  starting_location TEXT,
  tour_type TEXT,
  price NUMERIC(12, 2) CHECK (price IS NULL OR price >= 0),
  currency_code TEXT NOT NULL DEFAULT 'USD' REFERENCES public.currencies(code),
  pricing_basis TEXT NOT NULL DEFAULT 'custom_quote' CHECK (pricing_basis IN (
    'per_person', 'per_group', 'per_vehicle', 'fixed_package', 'starting_from', 'custom_quote'
  )),
  min_travelers INT NOT NULL DEFAULT 1 CHECK (min_travelers > 0),
  max_travelers INT CHECK (max_travelers IS NULL OR max_travelers >= min_travelers),
  availability_notes TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tours_status ON public.tours(status);
CREATE INDEX idx_tours_featured ON public.tours(is_featured) WHERE status = 'published';
CREATE INDEX idx_tours_category ON public.tours(category_id);

CREATE TRIGGER trg_tours_updated_at
  BEFORE UPDATE ON public.tours
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 14. Tour Translations
CREATE TABLE public.tour_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_id UUID NOT NULL REFERENCES public.tours(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL CHECK (language_code IN ('en', 'fr', 'de')),
  title TEXT NOT NULL,
  short_description TEXT,
  full_description TEXT,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  included_services TEXT[] NOT NULL DEFAULT '{}',
  excluded_services TEXT[] NOT NULL DEFAULT '{}',
  seo_title TEXT,
  seo_description TEXT,
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tour_id, language_code)
);

CREATE TRIGGER trg_tour_translations_updated_at
  BEFORE UPDATE ON public.tour_translations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 15. Tour Itinerary Days
CREATE TABLE public.tour_itinerary_days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_id UUID NOT NULL REFERENCES public.tours(id) ON DELETE CASCADE,
  day_number INT NOT NULL CHECK (day_number > 0),
  destination_id UUID REFERENCES public.destinations(id) ON DELETE SET NULL,
  destination_label TEXT,
  accommodation_id UUID REFERENCES public.accommodations(id) ON DELETE SET NULL,
  accommodation_label TEXT,
  meals TEXT,
  transportation TEXT,
  travel_info TEXT,
  image_ids UUID[] NOT NULL DEFAULT '{}',
  -- Localized day copy stored per language for clean editing & fallback
  translations JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tour_id, day_number)
);

CREATE INDEX idx_itinerary_days_tour ON public.tour_itinerary_days(tour_id, day_number);

CREATE TRIGGER trg_tour_itinerary_days_updated_at
  BEFORE UPDATE ON public.tour_itinerary_days
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 16. CMS Pages & Page Translations
CREATE TABLE public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  hero_image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.page_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id UUID NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL CHECK (language_code IN ('en', 'fr', 'de')),
  title TEXT NOT NULL,
  subtitle TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  seo_title TEXT,
  seo_description TEXT,
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (page_id, language_code)
);

-- 17. Blog / Travel Journal Articles & Translations
CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  category TEXT,
  cover_image_id UUID REFERENCES public.media(id) ON DELETE SET NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.article_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  language_code TEXT NOT NULL CHECK (language_code IN ('en', 'fr', 'de')),
  title TEXT NOT NULL,
  excerpt TEXT,
  body TEXT,
  seo_title TEXT,
  seo_description TEXT,
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (article_id, language_code)
);

-- 18. FAQs (multilingual via JSONB or language_code)
CREATE TABLE public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL DEFAULT 'General',
  language_code TEXT NOT NULL DEFAULT 'en' CHECK (language_code IN ('en', 'fr', 'de')),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Testimonials (only genuine, approved testimonials published)
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_country TEXT,
  tour_id UUID REFERENCES public.tours(id) ON DELETE SET NULL,
  quote TEXT NOT NULL,
  travel_date DATE,
  is_approved BOOLEAN NOT NULL DEFAULT FALSE,
  approved_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
