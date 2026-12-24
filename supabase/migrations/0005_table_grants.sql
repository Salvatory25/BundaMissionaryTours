-- =============================================================================
-- Migration 0005: Explicit Least-Privilege Table Grants (Defense-in-Depth + RLS)
-- Bunda Missionary Tours — PostgreSQL / Supabase
-- =============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 1. Public Read-Only Grants for `anon` (strictly filtered by RLS policies)
-- Zero grants to `anon` on customers, bookings, inquiries, quotations, payments,
-- profiles, roles, notifications, email_logs, or audit_logs.
GRANT SELECT ON TABLE
  public.currencies,
  public.site_settings,
  public.media,
  public.tour_categories,
  public.tours,
  public.tour_translations,
  public.tour_itinerary_days,
  public.destinations,
  public.destination_translations,
  public.activities,
  public.accommodations,
  public.pages,
  public.page_translations,
  public.articles,
  public.article_translations,
  public.faqs,
  public.testimonials
TO anon;

-- 2. Authenticated Staff Grants (strictly gated by RBAC RLS policies in 0004)
GRANT SELECT ON TABLE
  public.roles,
  public.permissions,
  public.role_permissions,
  public.payment_events,
  public.email_logs
TO authenticated;

GRANT SELECT, INSERT ON TABLE
  public.audit_logs
TO authenticated;

GRANT SELECT, UPDATE ON TABLE
  public.notifications
TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.profiles,
  public.currencies,
  public.site_settings,
  public.media,
  public.tour_categories,
  public.tours,
  public.tour_translations,
  public.tour_itinerary_days,
  public.destinations,
  public.destination_translations,
  public.activities,
  public.accommodations,
  public.pages,
  public.page_translations,
  public.articles,
  public.article_translations,
  public.faqs,
  public.testimonials,
  public.customers,
  public.inquiries,
  public.bookings,
  public.travelers,
  public.quotations,
  public.quotation_versions,
  public.quotation_items,
  public.payments
TO authenticated;

GRANT EXECUTE ON FUNCTION public.is_active_staff(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_permission(TEXT, UUID) TO authenticated;

NOTIFY pgrst, 'reload schema';
