-- 0010_update_company_location_arusha.sql
-- Updates the official company headquarters/office location to Arusha, Tanzania.

UPDATE public.site_settings
SET
  value = COALESCE(value, '{}'::jsonb) || jsonb_build_object(
    'office_address', 'Arusha, Tanzania'
  ),
  updated_at = now()
WHERE key = 'general';

UPDATE public.site_settings
SET
  value = COALESCE(value, '{}'::jsonb) || jsonb_build_object(
    'hero_subheadline',
    'Thoughtfully crafted wildlife safaris, Zanzibar island escapes, and Mount Kilimanjaro expeditions planned from our base in Arusha, Tanzania.'
  ),
  updated_at = now()
WHERE key = 'homepage'
  AND (value->>'hero_subheadline') ILIKE '%base in Zanzibar%';
