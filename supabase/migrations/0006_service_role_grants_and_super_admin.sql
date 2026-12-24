-- =============================================================================
-- Migration 0006: Service Role Grants (for Edge Functions) & Initial Super Admin
-- Bunda Missionary Tours — PostgreSQL / Supabase
-- =============================================================================

GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO service_role;

-- Link initial Super Admin staff profile if the auth user exists
INSERT INTO public.profiles (id, email, full_name, role_id, is_active)
SELECT
  u.id,
  u.email,
  'Bunda Super Admin',
  r.id,
  TRUE
FROM auth.users u
JOIN public.roles r ON r.code = 'super_admin'
WHERE LOWER(u.email) = 'admin@bundamissionary.com'
ON CONFLICT (id) DO UPDATE SET
  role_id = EXCLUDED.role_id,
  is_active = TRUE;

NOTIFY pgrst, 'reload schema';
