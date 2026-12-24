-- =============================================================================
-- Migration 0007: Seed Current Website Photos into Media Library
-- Allows the admin client to immediately view, edit, replace, or delete all
-- photos displayed across the website from /admin/media.
-- =============================================================================

INSERT INTO public.media (
  storage_bucket,
  storage_path,
  public_url,
  file_name,
  mime_type,
  file_size_bytes,
  media_type,
  category,
  tags,
  alt_text,
  is_original_client_asset
) VALUES
  (
    'public-media',
    'brand/bunda-logo.png',
    '/assets/bunda-logo.png',
    'bunda-logo.png',
    'image/png',
    1004743,
    'image',
    'brand',
    ARRAY['logo', 'official'],
    'Bunda Missionary Tours Official Logo',
    TRUE
  ),
  (
    'public-media',
    'starter/serengeti-hero.jpg',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80',
    'serengeti-savannah-hero.jpg',
    'image/jpeg',
    350000,
    'image',
    'safari',
    ARRAY['hero', 'serengeti', 'wildlife'],
    'Serengeti Savannah Wildlife (Hero & Safari)',
    FALSE
  ),
  (
    'public-media',
    'starter/zanzibar-coast.jpg',
    'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=80',
    'zanzibar-turquoise-coast.jpg',
    'image/jpeg',
    320000,
    'image',
    'zanzibar',
    ARRAY['zanzibar', 'beach', 'dhow'],
    'Zanzibar Turquoise Coast & Traditional Dhow',
    FALSE
  ),
  (
    'public-media',
    'starter/ngorongoro-plains.jpg',
    'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80',
    'ngorongoro-highlands.jpg',
    'image/jpeg',
    310000,
    'image',
    'safari',
    ARRAY['ngorongoro', 'wildlife', 'plains'],
    'Ngorongoro Highlands & Plains',
    FALSE
  ),
  (
    'public-media',
    'starter/mount-kilimanjaro.jpg',
    'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1600&q=80',
    'mount-kilimanjaro-summit.jpg',
    'image/jpeg',
    340000,
    'image',
    'kilimanjaro',
    ARRAY['kilimanjaro', 'mountain', 'trekking'],
    'Mount Kilimanjaro Summit Ridge',
    FALSE
  ),
  (
    'public-media',
    'starter/acacia-sunset.jpg',
    'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1400&q=80',
    'acacia-sunset.jpg',
    'image/jpeg',
    290000,
    'image',
    'safari',
    ARRAY['sunset', 'savannah'],
    'Tanzanian Acacia Horizons at Sunset',
    FALSE
  ),
  (
    'public-media',
    'starter/lion-simba.jpg',
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80',
    'tanzania-lion.jpg',
    'image/jpeg',
    280000,
    'image',
    'safari',
    ARRAY['lion', 'big-five'],
    'Tanzania Lion (Simba)',
    FALSE
  ),
  (
    'public-media',
    'starter/leopard-chui.jpg',
    'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1200&q=80',
    'tanzania-leopard.jpg',
    'image/jpeg',
    260000,
    'image',
    'safari',
    ARRAY['leopard', 'big-five'],
    'Tanzania Leopard (Chui)',
    FALSE
  ),
  (
    'public-media',
    'starter/elephant-tembo.jpg',
    'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
    'african-elephant.jpg',
    'image/jpeg',
    270000,
    'image',
    'safari',
    ARRAY['elephant', 'big-five'],
    'African Elephant (Tembo)',
    FALSE
  )
ON CONFLICT (storage_path) DO NOTHING;
