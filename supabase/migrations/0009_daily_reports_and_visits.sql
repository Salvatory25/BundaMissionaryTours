-- 0009_daily_reports_and_visits.sql
-- Lightweight privacy-friendly visitor tracking + automated daily website reports
-- Keeps Supabase active every 24h while giving Bunda staff a real daily business summary.

CREATE TABLE IF NOT EXISTS public.page_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  language text NOT NULL DEFAULT 'en',
  referrer_host text,
  visited_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_page_visits_visited_at ON public.page_visits (visited_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_visits_path ON public.page_visits (path);

CREATE TABLE IF NOT EXISTS public.daily_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_date date NOT NULL UNIQUE,
  visitors_today integer NOT NULL DEFAULT 0,
  total_visitors integer NOT NULL DEFAULT 0,
  inquiries_today integer NOT NULL DEFAULT 0,
  pending_inquiries integer NOT NULL DEFAULT 0,
  bookings_today integer NOT NULL DEFAULT 0,
  pending_bookings integer NOT NULL DEFAULT 0,
  confirmed_bookings integer NOT NULL DEFAULT 0,
  new_customers_today integer NOT NULL DEFAULT 0,
  total_customers integer NOT NULL DEFAULT 0,
  published_tours integer NOT NULL DEFAULT 0,
  quotations_today integer NOT NULL DEFAULT 0,
  db_latency_ms integer NOT NULL DEFAULT 0,
  summary_text text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_daily_reports_date ON public.daily_reports (report_date DESC);

ALTER TABLE public.page_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_reports ENABLE ROW LEVEL SECURITY;

-- Public visitors can log a page view (no PII), but cannot read visitor logs
DROP POLICY IF EXISTS "Public can log page visits" ON public.page_visits;
CREATE POLICY "Public can log page visits"
  ON public.page_visits
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (length(path) <= 300 AND length(language) <= 10);

-- Only active staff can read visitor stats and daily reports
DROP POLICY IF EXISTS "Staff can view page visits" ON public.page_visits;
CREATE POLICY "Staff can view page visits"
  ON public.page_visits
  FOR SELECT
  TO authenticated
  USING (public.is_active_staff());

DROP POLICY IF EXISTS "Staff can view daily reports" ON public.daily_reports;
CREATE POLICY "Staff can view daily reports"
  ON public.daily_reports
  FOR SELECT
  TO authenticated
  USING (public.is_active_staff());

-- PostgreSQL 17 explicit least-privilege grants
GRANT INSERT ON TABLE public.page_visits TO anon;
GRANT SELECT, INSERT ON TABLE public.page_visits TO authenticated;
GRANT SELECT ON TABLE public.daily_reports TO authenticated;
GRANT ALL ON TABLE public.page_visits TO service_role;
GRANT ALL ON TABLE public.daily_reports TO service_role;
