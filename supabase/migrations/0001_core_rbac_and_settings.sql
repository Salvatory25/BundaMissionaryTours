-- =============================================================================
-- Migration 0001: Core RBAC, Staff Profiles, Site Settings & Currencies
-- Bunda Missionary Tours — PostgreSQL / Supabase
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Generic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 1. Roles
CREATE TABLE public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE CHECK (code IN (
    'super_admin',
    'administrator',
    'tour_manager',
    'booking_officer',
    'content_editor'
  )),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Permissions
CREATE TABLE public.permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Role-Permissions Mapping
CREATE TABLE public.role_permissions (
  role_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES public.permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

-- 4. Staff Profiles (linked to auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  role_id UUID REFERENCES public.roles(id) ON DELETE RESTRICT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 5. Currencies (explicit exchange rates with timestamps; never invented silently)
CREATE TABLE public.currencies (
  code TEXT PRIMARY KEY CHECK (char_length(code) = 3),
  name TEXT NOT NULL,
  symbol TEXT NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  exchange_rate_to_usd NUMERIC(14, 6),
  rate_updated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_currencies_updated_at
  BEFORE UPDATE ON public.currencies
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. Site Settings (Singleton-style key-value / structured settings)
CREATE TABLE public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Seed default roles & permissions
INSERT INTO public.roles (code, name, description) VALUES
  ('super_admin', 'Super Admin', 'Full system, security, staff, and configuration access'),
  ('administrator', 'Administrator', 'Website, bookings, settings, and staff management'),
  ('tour_manager', 'Tour Manager', 'Tours, itineraries, destinations, and quotations'),
  ('booking_officer', 'Booking Officer', 'Inquiries, customers, bookings, and payment tracking'),
  ('content_editor', 'Content Editor', 'Pages, media library, blog posts, FAQs, and translations');

INSERT INTO public.permissions (code, description) VALUES
  ('tours.manage', 'Create, edit, publish, and delete tours and itineraries'),
  ('destinations.manage', 'Manage destinations, activities, and accommodations'),
  ('bookings.manage', 'View and manage bookings and inquiries'),
  ('customers.manage', 'View and manage customer profiles'),
  ('quotations.manage', 'Create, version, and send quotations'),
  ('payments.manage', 'View payment records and record manual/refund statuses'),
  ('content.manage', 'Manage pages, articles, FAQs, testimonials, media, and translations'),
  ('settings.manage', 'Manage website settings, SEO, currencies, and integrations'),
  ('staff.manage', 'Manage staff accounts and role assignments'),
  ('audit.view', 'View system audit logs');

-- Assign permissions to roles
INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.roles r CROSS JOIN public.permissions p
WHERE r.code = 'super_admin';

INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.roles r JOIN public.permissions p ON p.code IN (
  'tours.manage', 'destinations.manage', 'bookings.manage', 'customers.manage',
  'quotations.manage', 'payments.manage', 'content.manage', 'settings.manage',
  'staff.manage', 'audit.view'
)
WHERE r.code = 'administrator';

INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.roles r JOIN public.permissions p ON p.code IN (
  'tours.manage', 'destinations.manage', 'quotations.manage', 'content.manage'
)
WHERE r.code = 'tour_manager';

INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.roles r JOIN public.permissions p ON p.code IN (
  'bookings.manage', 'customers.manage', 'quotations.manage', 'payments.manage'
)
WHERE r.code = 'booking_officer';

INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.roles r JOIN public.permissions p ON p.code IN (
  'content.manage'
)
WHERE r.code = 'content_editor';

-- Seed default currencies
INSERT INTO public.currencies (code, name, symbol, is_default, is_active) VALUES
  ('USD', 'US Dollar', '$', TRUE, TRUE),
  ('EUR', 'Euro', '€', FALSE, TRUE),
  ('TZS', 'Tanzanian Shilling', 'TSh', FALSE, TRUE);

-- Security Definer RBAC Helpers (used by RLS policies)
CREATE OR REPLACE FUNCTION public.is_active_staff(uid UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = uid
      AND p.is_active = TRUE
      AND p.role_id IS NOT NULL
  );
$$;

CREATE OR REPLACE FUNCTION public.has_permission(perm_code TEXT, uid UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles prof
    JOIN public.role_permissions rp ON rp.role_id = prof.role_id
    JOIN public.permissions perm ON perm.id = rp.permission_id
    WHERE prof.id = uid
      AND prof.is_active = TRUE
      AND perm.code = perm_code
  );
$$;
