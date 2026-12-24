-- =============================================================================
-- Migration 0004: Strict Row Level Security (RLS) & Storage Buckets
-- Bunda Missionary Tours — PostgreSQL / Supabase
-- =============================================================================

-- Enable RLS on ALL tables (deny-by-default)
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.currencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destination_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.accommodations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_itinerary_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travelers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- PUBLIC READ POLICIES (Published Public Content ONLY)
-- -----------------------------------------------------------------------------
CREATE POLICY "Public read active currencies"
  ON public.currencies FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read public site settings"
  ON public.site_settings FOR SELECT USING (is_public = TRUE);

CREATE POLICY "Public read public media"
  ON public.media FOR SELECT USING (storage_bucket = 'public-media');

CREATE POLICY "Public read active tour categories"
  ON public.tour_categories FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read published tours"
  ON public.tours FOR SELECT USING (status = 'published');

CREATE POLICY "Public read published tour translations"
  ON public.tour_translations FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.tours t WHERE t.id = tour_id AND t.status = 'published')
  );

CREATE POLICY "Public read published tour itinerary days"
  ON public.tour_itinerary_days FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.tours t WHERE t.id = tour_id AND t.status = 'published')
  );

CREATE POLICY "Public read published destinations"
  ON public.destinations FOR SELECT USING (status = 'published');

CREATE POLICY "Public read published destination translations"
  ON public.destination_translations FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.destinations d WHERE d.id = destination_id AND d.status = 'published')
  );

CREATE POLICY "Public read active activities"
  ON public.activities FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read active accommodations"
  ON public.accommodations FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public read published pages"
  ON public.pages FOR SELECT USING (status = 'published');

CREATE POLICY "Public read published page translations"
  ON public.page_translations FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.pages p WHERE p.id = page_id AND p.status = 'published')
  );

CREATE POLICY "Public read published articles"
  ON public.articles FOR SELECT USING (status = 'published');

CREATE POLICY "Public read published article translations"
  ON public.article_translations FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.articles a WHERE a.id = article_id AND a.status = 'published')
  );

CREATE POLICY "Public read published faqs"
  ON public.faqs FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public read approved testimonials"
  ON public.testimonials FOR SELECT USING (is_approved = TRUE);

-- -----------------------------------------------------------------------------
-- STAFF & RBAC POLICIES (Authenticated active staff with explicit permissions)
-- -----------------------------------------------------------------------------
CREATE POLICY "Staff read roles"
  ON public.roles FOR SELECT TO authenticated USING (public.is_active_staff());

CREATE POLICY "Staff read permissions"
  ON public.permissions FOR SELECT TO authenticated USING (public.is_active_staff());

CREATE POLICY "Staff read role_permissions"
  ON public.role_permissions FOR SELECT TO authenticated USING (public.is_active_staff());

CREATE POLICY "Staff read own or manage profiles"
  ON public.profiles FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.has_permission('staff.manage'));

CREATE POLICY "Staff manage profiles"
  ON public.profiles FOR ALL TO authenticated
  USING (public.has_permission('staff.manage'))
  WITH CHECK (public.has_permission('staff.manage'));

CREATE POLICY "Settings managers manage site_settings"
  ON public.site_settings FOR ALL TO authenticated
  USING (public.has_permission('settings.manage'))
  WITH CHECK (public.has_permission('settings.manage'));

CREATE POLICY "Settings managers manage currencies"
  ON public.currencies FOR ALL TO authenticated
  USING (public.has_permission('settings.manage'))
  WITH CHECK (public.has_permission('settings.manage'));

CREATE POLICY "Tour managers manage tours"
  ON public.tours FOR ALL TO authenticated
  USING (public.has_permission('tours.manage'))
  WITH CHECK (public.has_permission('tours.manage'));

CREATE POLICY "Tour managers manage tour translations"
  ON public.tour_translations FOR ALL TO authenticated
  USING (public.has_permission('tours.manage') OR public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('tours.manage') OR public.has_permission('content.manage'));

CREATE POLICY "Tour managers manage itinerary days"
  ON public.tour_itinerary_days FOR ALL TO authenticated
  USING (public.has_permission('tours.manage'))
  WITH CHECK (public.has_permission('tours.manage'));

CREATE POLICY "Tour managers manage categories"
  ON public.tour_categories FOR ALL TO authenticated
  USING (public.has_permission('tours.manage'))
  WITH CHECK (public.has_permission('tours.manage'));

CREATE POLICY "Destination managers manage destinations"
  ON public.destinations FOR ALL TO authenticated
  USING (public.has_permission('destinations.manage'))
  WITH CHECK (public.has_permission('destinations.manage'));

CREATE POLICY "Destination managers manage destination translations"
  ON public.destination_translations FOR ALL TO authenticated
  USING (public.has_permission('destinations.manage') OR public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('destinations.manage') OR public.has_permission('content.manage'));

CREATE POLICY "Destination managers manage activities"
  ON public.activities FOR ALL TO authenticated
  USING (public.has_permission('destinations.manage'))
  WITH CHECK (public.has_permission('destinations.manage'));

CREATE POLICY "Destination managers manage accommodations"
  ON public.accommodations FOR ALL TO authenticated
  USING (public.has_permission('destinations.manage'))
  WITH CHECK (public.has_permission('destinations.manage'));

CREATE POLICY "Content editors manage media"
  ON public.media FOR ALL TO authenticated
  USING (public.has_permission('content.manage') OR public.has_permission('tours.manage'))
  WITH CHECK (public.has_permission('content.manage') OR public.has_permission('tours.manage'));

CREATE POLICY "Content editors manage pages"
  ON public.pages FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

CREATE POLICY "Content editors manage page translations"
  ON public.page_translations FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

CREATE POLICY "Content editors manage articles"
  ON public.articles FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

CREATE POLICY "Content editors manage article translations"
  ON public.article_translations FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

CREATE POLICY "Content editors manage faqs"
  ON public.faqs FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

CREATE POLICY "Content editors manage testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (public.has_permission('content.manage'))
  WITH CHECK (public.has_permission('content.manage'));

-- -----------------------------------------------------------------------------
-- PRIVATE CRM, BOOKING, QUOTATION & PAYMENT POLICIES (Zero anon access)
-- -----------------------------------------------------------------------------
CREATE POLICY "Staff manage customers"
  ON public.customers FOR ALL TO authenticated
  USING (public.has_permission('customers.manage') OR public.has_permission('bookings.manage'))
  WITH CHECK (public.has_permission('customers.manage') OR public.has_permission('bookings.manage'));

CREATE POLICY "Staff manage inquiries"
  ON public.inquiries FOR ALL TO authenticated
  USING (public.has_permission('bookings.manage'))
  WITH CHECK (public.has_permission('bookings.manage'));

CREATE POLICY "Staff manage bookings"
  ON public.bookings FOR ALL TO authenticated
  USING (public.has_permission('bookings.manage'))
  WITH CHECK (public.has_permission('bookings.manage'));

CREATE POLICY "Staff manage travelers"
  ON public.travelers FOR ALL TO authenticated
  USING (public.has_permission('bookings.manage'))
  WITH CHECK (public.has_permission('bookings.manage'));

CREATE POLICY "Staff manage quotations"
  ON public.quotations FOR ALL TO authenticated
  USING (public.has_permission('quotations.manage'))
  WITH CHECK (public.has_permission('quotations.manage'));

CREATE POLICY "Staff manage quotation versions"
  ON public.quotation_versions FOR ALL TO authenticated
  USING (public.has_permission('quotations.manage'))
  WITH CHECK (public.has_permission('quotations.manage'));

CREATE POLICY "Staff manage quotation items"
  ON public.quotation_items FOR ALL TO authenticated
  USING (public.has_permission('quotations.manage'))
  WITH CHECK (public.has_permission('quotations.manage'));

CREATE POLICY "Staff view & manage payments"
  ON public.payments FOR ALL TO authenticated
  USING (public.has_permission('payments.manage'))
  WITH CHECK (public.has_permission('payments.manage'));

CREATE POLICY "Staff read payment events"
  ON public.payment_events FOR SELECT TO authenticated
  USING (public.has_permission('payments.manage'));

CREATE POLICY "Staff read own notifications"
  ON public.notifications FOR SELECT TO authenticated
  USING (recipient_id = auth.uid() OR recipient_id IS NULL);

CREATE POLICY "Staff update own notifications"
  ON public.notifications FOR UPDATE TO authenticated
  USING (recipient_id = auth.uid());

CREATE POLICY "Staff read email logs"
  ON public.email_logs FOR SELECT TO authenticated
  USING (public.has_permission('bookings.manage') OR public.has_permission('settings.manage'));

CREATE POLICY "Auditors read audit logs"
  ON public.audit_logs FOR SELECT TO authenticated
  USING (public.has_permission('audit.view'));

CREATE POLICY "Staff insert audit logs"
  ON public.audit_logs FOR INSERT TO authenticated
  WITH CHECK (public.is_active_staff());

-- -----------------------------------------------------------------------------
-- SUPABASE STORAGE BUCKETS & POLICIES
-- -----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'public-media',
    'public-media',
    TRUE,
    15728640,
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4']
  ),
  (
    'documents-private',
    'documents-private',
    FALSE,
    20971520,
    ARRAY['application/pdf']
  )
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read public-media objects"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'public-media');

CREATE POLICY "Staff upload public-media objects"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'public-media'
    AND (public.has_permission('content.manage') OR public.has_permission('tours.manage'))
  );

CREATE POLICY "Staff delete public-media objects"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'public-media'
    AND (public.has_permission('content.manage') OR public.has_permission('tours.manage'))
  );

CREATE POLICY "Staff manage private documents"
  ON storage.objects FOR ALL TO authenticated
  USING (
    bucket_id = 'documents-private'
    AND (public.has_permission('quotations.manage') OR public.has_permission('bookings.manage'))
  )
  WITH CHECK (
    bucket_id = 'documents-private'
    AND (public.has_permission('quotations.manage') OR public.has_permission('bookings.manage'))
  );
