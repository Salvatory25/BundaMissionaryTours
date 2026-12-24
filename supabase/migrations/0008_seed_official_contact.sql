-- =============================================================================
-- Migration 0008: Seed Official Contact Number in Site Settings
-- =============================================================================

INSERT INTO public.site_settings (key, is_public, value)
VALUES (
  'general',
  TRUE,
  jsonb_build_object(
    'whatsapp_number', '255678012692',
    'office_address', 'Zanzibar, Tanzania',
    'legal_entity_name', 'Bunda Missionary Tours'
  )
)
ON CONFLICT (key) DO UPDATE SET
  is_public = TRUE,
  value = public.site_settings.value || jsonb_build_object('whatsapp_number', '255678012692');
