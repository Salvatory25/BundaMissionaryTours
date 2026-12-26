-- 0011_seed_live_catalog.sql
-- Seeds all 9 starter tours, their full day-by-day itineraries, 4 destinations, and FAQs
-- into live Supabase so the staff portal (/matata) can edit, replace photos, reorder, delete, or add new items.

-- ==========================================
-- 1. DESTINATIONS
-- ==========================================
DO $$
DECLARE v_dest_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe%' LIMIT 1;
  INSERT INTO public.destinations (slug, country_region, main_image_id, status, sort_order)
  VALUES ('zanzibar-archipelago', 'Indian Ocean Archipelago', v_media_id, 'published', 1)
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_dest_id FROM public.destinations WHERE slug = 'zanzibar-archipelago';
  IF v_dest_id IS NOT NULL THEN
    INSERT INTO public.destination_translations (destination_id, language_code, name, summary, description, travel_info, activities)
    VALUES (v_dest_id, 'en', 'Zanzibar', 'Historic Stone Town alleys, fragrant spice farms, and luminous Indian Ocean beaches — the ideal coastal pairing with a mainland safari.', 'Zanzibar blends centuries of Swahili, Omani, Indian, and East African heritage with coral-fringed beaches and tranquil turquoise lagoons. Whether as a standalone island escape or the restful finale after a mainland safari, Zanzibar offers deep cultural texture and coastal serenity.', 'June to October and December to February offer the driest coastal weather.', ARRAY['Stone Town UNESCO Heritage Walks', 'Spice Plantation Tours', 'Jozani Forest & Red Colobus Monkeys', 'Sunset Dhow Sailing & Snorkeling']::text[])
    ON CONFLICT (destination_id, language_code) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_dest_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1516426122078-c23e76319801%' LIMIT 1;
  INSERT INTO public.destinations (slug, country_region, main_image_id, status, sort_order)
  VALUES ('serengeti-national-park', 'Northern Tanzania', v_media_id, 'published', 2)
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_dest_id FROM public.destinations WHERE slug = 'serengeti-national-park';
  IF v_dest_id IS NOT NULL THEN
    INSERT INTO public.destination_translations (destination_id, language_code, name, summary, description, travel_info, activities)
    VALUES (v_dest_id, 'en', 'Serengeti', 'Endless savannah horizons, big-cat habitats, and the annual Great Migration across northern and central plains.', 'Tanzania’s flagship wilderness spans sweeping grasslands, rocky kopjes, and riverine woodlands. Depending on the season, travelers can witness calving herds in the south, dramatic river crossings in the north, or year-round resident wildlife across central Seronera.', 'Year-round destination; dry season (June–October) and calving season (January–March) are especially popular.', ARRAY['Morning & Sunset Game Drives', 'Seasonal Great Migration Tracking', 'Optional Hot-Air Balloon Safaris']::text[])
    ON CONFLICT (destination_id, language_code) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_dest_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e%' LIMIT 1;
  INSERT INTO public.destinations (slug, country_region, main_image_id, status, sort_order)
  VALUES ('ngorongoro-crater', 'Ngorongoro Conservation Area', v_media_id, 'published', 3)
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_dest_id FROM public.destinations WHERE slug = 'ngorongoro-crater';
  IF v_dest_id IS NOT NULL THEN
    INSERT INTO public.destination_translations (destination_id, language_code, name, summary, description, travel_info, activities)
    VALUES (v_dest_id, 'en', 'Ngorongoro Crater', 'A dramatic volcanic caldera sheltering dense wildlife populations across grasslands, springs, and acacia forest.', 'Formed millions of years ago, the Ngorongoro Crater creates a natural amphitheater where elephants, lions, hippos, flamingos, and endangered black rhinos coexist within a breathtaking rim-framed landscape.', 'Excellent wildlife viewing year-round; green highlands from November to May and crisp skies from June to October.', ARRAY['Crater Floor Game Drives', 'Highlands Walks', 'Maasai Cultural Visits']::text[])
    ON CONFLICT (destination_id, language_code) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_dest_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b%' LIMIT 1;
  INSERT INTO public.destinations (slug, country_region, main_image_id, status, sort_order)
  VALUES ('mount-kilimanjaro', 'Kilimanjaro Region', v_media_id, 'published', 4)
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_dest_id FROM public.destinations WHERE slug = 'mount-kilimanjaro';
  IF v_dest_id IS NOT NULL THEN
    INSERT INTO public.destination_translations (destination_id, language_code, name, summary, description, travel_info, activities)
    VALUES (v_dest_id, 'en', 'Mount Kilimanjaro', 'Africa’s highest peak rising from tropical rainforest to alpine desert and glacial summit ridges.', 'Standing at 5,895 meters, Mount Kilimanjaro is the world’s tallest free-standing mountain. Thoughtful route selection — such as Lemosho, Machame, or Rongai — gives trekkers the time needed to acclimatize safely.', 'January to March and June to October provide the clearest climbing conditions.', ARRAY['Multi-Day Summit Treks', 'Day Hikes on Shira Plateau', 'Coffee & Foothill Tours']::text[])
    ON CONFLICT (destination_id, language_code) DO NOTHING;
  END IF;
END $$;

-- ==========================================
-- 2. TOURS & DAY-BY-DAY ITINERARIES
-- ==========================================
DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'safari-zanzibar' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1516426122078-c23e76319801%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('grand-serengeti-ngorongoro-zanzibar-signature', v_cat_id, v_media_id, 10, 9, 'Arusha / Kilimanjaro (JRO)', 'Luxury', 5450, 'USD', 'starting_from', 2, 8, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'grand-serengeti-ngorongoro-zanzibar-signature';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Grand Migration Safari & Zanzibar Sanctuary', 'Track seasonal herds across the Serengeti and Ngorongoro Crater before flying direct to Zanzibar for boutique coastal serenity.', 'Our flagship ten-day Bush-to-Beach journey pairs Tanzania’s most celebrated northern wildlife reserves with effortless coastal restoration in Zanzibar. Every lodge, bush flight, and game drive is paced privately around your travel dates.', ARRAY['Private game drives across Tarangire, Ngorongoro Crater, and the Serengeti', 'Direct regional bush flight from Serengeti airstrip to Zanzibar', 'Guided Stone Town Swahili heritage walk and spice plantation visit', 'Three restorative nights along Zanzibar’s northern turquoise coast']::text[], ARRAY['Private 4x4 safari vehicle with experienced driver-guide', 'National park conservation and crater service fees', 'Regional flight from Serengeti to Zanzibar', 'Handpicked luxury lodges, tented camps, and beachfront resort']::text[], ARRAY['International flights and Tanzania entry visa', 'Comprehensive travel and medical insurance', 'Optional excursions, personal items, and gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Arusha', 'Luxury Arusha Lodge', 'Dinner', 'Private Transfer', '{"en":{"title":"Arrival in Northern Tanzania","description":"Private airport meet-and-greet and transfer to your tranquil garden lodge."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Tarangire', 'Tarangire Tented Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Baobabs & Elephants of Tarangire","description":"Full game drive among ancient baobab silhouettes and riverine elephant herds."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Ngorongoro Crater', 'Ngorongoro Highlands Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Floor","description":"Descend into the caldera for dense wildlife viewing across grasslands and soda lakes."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Serengeti', 'Luxury Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Onto the Endless Serengeti Plains","description":"Enter the Serengeti with wildlife viewing en route to your luxury bush camp."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Serengeti', 'Luxury Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Full Day Tracking Serengeti Wildlife","description":"Sunrise and golden-hour game drives tailored to seasonal migration corridors."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Stone Town, Zanzibar', 'Boutique Stone Town Hotel', 'Breakfast, Dinner', 'Regional Flight & Private Transfer', '{"en":{"title":"Bush Flight Direct to Zanzibar","description":"Fly straight from the savannah to Zanzibar and unwind in historic Stone Town."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Nungwi Coast', 'Luxury Zanzibar Beach Resort', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Stone Town Heritage & Spice Farms to the Coast","description":"Morning guided heritage walk and aromatic spice tour before transferring north."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Nungwi Coast', 'Luxury Zanzibar Beach Resort', 'Breakfast, Dinner', 'Traditional Dhow', '{"en":{"title":"Indian Ocean Leisure & Sunset Dhow","description":"Relax on white-sand beaches with a late-afternoon wooden dhow sail."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 9, 'Zanzibar Coast', 'Luxury Zanzibar Beach Resort', 'Breakfast, Dinner', 'At Leisure', '{"en":{"title":"Reef Snorkeling & Coastal Serenity","description":"Optional coral reef snorkeling or unhurried spa and ocean time."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 10, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Departure from Zanzibar","description":"Private transfer to Abeid Amani Karume International Airport."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'safari-zanzibar' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('kilimanjaro-foothills-savannah-zanzibar-retreat', v_cat_id, v_media_id, 9, 8, 'Kilimanjaro (JRO)', 'Mid-Range', 3890, 'USD', 'starting_from', 2, 8, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'kilimanjaro-foothills-savannah-zanzibar-retreat';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Kilimanjaro Foothills, Savannah & Spice Island', 'Blend lush Kilimanjaro coffee foothills and classic northern parks with warm Indian Ocean days in Zanzibar.', 'A well-balanced nine-day journey combining cultural foothill walks, three iconic wildlife reserves, and relaxing Zanzibar beach days in carefully chosen mid-range lodges and tented camps.', ARRAY['Coffee farm and waterfall walk in the Kilimanjaro foothills', 'Elephant herds in Tarangire and big cats in the Serengeti', 'Full-day game drive inside Ngorongoro Crater', 'Three nights on Zanzibar’s palm-fringed coast']::text[], ARRAY['Private 4x4 safari vehicle and driver-guide', 'Park fees, foothill excursion, and regional flight to Zanzibar', 'Comfortable handpicked lodges, tented camps, and beach hotel']::text[], ARRAY['International flights, visa, travel insurance, and gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Moshi', 'Moshi Boutique Lodge', 'Dinner', 'Private Transfer', '{"en":{"title":"Arrival & Kilimanjaro Foothills","description":"Arrive at Kilimanjaro Airport and settle in beneath Africa’s highest peak."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Tarangire', 'Tarangire Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Coffee Heritage & Tarangire","description":"Morning coffee roasting walk followed by afternoon wildlife viewing in Tarangire."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Ngorongoro Crater', 'Karatu Highlands Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater","description":"Full day exploring the Ngorongoro caldera floor."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Serengeti', 'Serengeti Tented Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Serengeti National Park","description":"Drive onto the central Serengeti plains with game viewing en route."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Serengeti', 'Serengeti Tented Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Full Day in the Serengeti","description":"Full day exploring wildlife-rich river valleys and rocky kopjes."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Zanzibar', 'Zanzibar Beach Hotel', 'Breakfast, Dinner', 'Regional Flight & Transfer', '{"en":{"title":"Fly to Zanzibar","description":"Direct bush flight to Zanzibar and private transfer to your beach retreat."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Zanzibar', 'Zanzibar Beach Hotel', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Stone Town & Spice Plantation","description":"Guided discovery of Stone Town and rural spice farms."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Zanzibar', 'Zanzibar Beach Hotel', 'Breakfast, Dinner', 'At Leisure', '{"en":{"title":"Indian Ocean Leisure","description":"Unhurried beach day with optional snorkeling or dhow sailing."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 9, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Departure","description":"Private transfer to Zanzibar Airport."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'honeymoon-packages' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('honeymoon-savannah-and-indian-ocean-escape', v_cat_id, v_media_id, 8, 7, 'Arusha', 'Boutique', 4280, 'USD', 'starting_from', 2, 2, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'honeymoon-savannah-and-indian-ocean-escape';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Honeymoon: Golden Plains & Zanzibar Coast', 'Intimate candlelit bush camps in the Serengeti paired with sunset dhow sails and quiet beaches in Zanzibar.', 'Designed exclusively for couples celebrating a honeymoon or anniversary, balancing exhilarating private game drives with secluded coastal elegance in Zanzibar.', ARRAY['Private 4x4 safari vehicle exclusively for the two of you', 'Intimate tented camp stays under Serengeti stars', 'Private sunset wooden dhow cruise off Zanzibar’s coast']::text[], ARRAY['Private safari vehicle, park fees, and domestic flight to Zanzibar', 'Romantic boutique camps and beachfront suite', 'Private sunset dhow experience']::text[], ARRAY['International airfare, visas, insurance, and personal extras']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Tarangire', 'Boutique Tarangire Camp', 'Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Tarangire Wilderness","description":"Private game drive among baobab groves and sundowners overlooking the valley."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Ngorongoro Crater', 'Highlands Boutique Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Descent","description":"Early descent into the volcanic crater for remarkable wildlife encounters."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Central Serengeti', 'Romantic Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Serengeti Savannah","description":"Journey onto the Serengeti plains to your intimate tented camp."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Central Serengeti', 'Romantic Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Sunrise Over the Serengeti","description":"Optional hot-air balloon flight followed by relaxed afternoon wildlife tracking."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Kendwa Beach, Zanzibar', 'Boutique Zanzibar Beach Resort', 'Breakfast, Dinner', 'Regional Flight & Transfer', '{"en":{"title":"Fly from Bush to Beach","description":"Direct flight to Zanzibar and transfer to your oceanfront retreat."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Zanzibar Coast', 'Boutique Zanzibar Beach Resort', 'Breakfast, Dinner', 'Traditional Dhow', '{"en":{"title":"Private Sunset Dhow & Ocean Time","description":"Slow morning by the sea followed by a private sunset dhow sail."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Zanzibar', 'Boutique Zanzibar Beach Resort', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Stone Town & Spice Discovery","description":"Optional guided stroll through Stone Town’s historic lanes and spice markets."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Farewell Zanzibar","description":"Private transfer to Zanzibar Airport."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'wildlife-safaris' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1546182990-dffeafbe841d%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('northern-circuit-classic-wildlife-safari', v_cat_id, v_media_id, 7, 6, 'Arusha', 'Mid-Range', 3350, 'USD', 'starting_from', 2, 6, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'northern-circuit-classic-wildlife-safari';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Northern Circuit Classic Wildlife Safari', 'Seven dedicated days exploring Tanzania’s northern parks — baobabs, flamingo lakes, big cats, and the Ngorongoro Crater.', 'Built for wildlife lovers and photographers who want maximum time inside Tanzania’s four signature northern parks without rushing.', ARRAY['Four distinct ecosystems across Tarangire, Manyara, Ngorongoro, and Serengeti', 'Two full nights deep inside Serengeti National Park', 'Private 4x4 safari vehicle with pop-up photographic roof']::text[], ARRAY['Private 4x4 vehicle, guide, park fees, full-board lodges and camps']::text[], ARRAY['International flights, visa, travel insurance, and gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Tarangire', 'Tarangire Lodge', 'Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Tarangire National Park","description":"Game viewing among baobab landscapes and elephant herds."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Lake Manyara', 'Karatu Highlands Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Lake Manyara National Park","description":"Explore groundwater forests, hippo pools, and lakeside birdlife."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Serengeti', 'Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Into the Serengeti","description":"Cross the Ngorongoro Highlands onto the vast Serengeti plains."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Serengeti', 'Serengeti Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Full Day Serengeti","description":"Morning and late-afternoon wildlife tracking across prime big-cat territory."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Ngorongoro', 'Ngorongoro Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Serengeti to Ngorongoro Rim","description":"Morning Serengeti drive before ascending to the Ngorongoro Highlands."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Ngorongoro Crater', 'Karatu Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Floor","description":"Full-day caldera safari seeking black rhino, lions, and flamingos."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Arusha', 'Departure', 'Breakfast', '4x4 Safari Vehicle', '{"en":{"title":"Return to Arusha","description":"Transfer back to Arusha or Kilimanjaro Airport (or connect onward to Zanzibar)."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'zanzibar-holidays' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1523805009345-7448845a9e53%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('zanzibar-island-spice-and-coast', v_cat_id, v_media_id, 6, 5, 'Zanzibar (ZNZ)', 'Boutique', 1850, 'USD', 'starting_from', 1, 10, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'zanzibar-island-spice-and-coast';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Zanzibar Spice Heritage & Turquoise Shores', 'Immerse yourself in Stone Town’s Swahili heritage, aromatic spice farms, Jozani Forest, and serene Indian Ocean beaches.', 'Crafted by our team in Arusha with trusted Zanzibar local partners, this six-day island journey balances authentic cultural encounters with sun-drenched coastal relaxation.', ARRAY['Guided walking tour through UNESCO-listed Stone Town', 'Sensory spice plantation tour and Jozani Forest red colobus walk', 'Traditional sunset dhow sail and coral reef snorkeling']::text[], ARRAY['Zanzibar airport transfers, private guided excursions, boutique accommodation']::text[], ARRAY['Flights to Zanzibar, travel insurance, optional water sports']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Stone Town', 'Stone Town Heritage Hotel', 'Dinner', 'Private Transfer', '{"en":{"title":"Welcome to Zanzibar & Stone Town","description":"Meet our local Zanzibar team at the airport and check into your heritage hotel."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Spice Region', 'Zanzibar Coastal Boutique Resort', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Stone Town & Spice Plantation","description":"Discover Swahili doors, historic markets, and fragrant spice estates."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Jozani & Coast', 'Zanzibar Coastal Boutique Resort', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Jozani Forest & Coastal Relaxation","description":"Morning walk among red colobus monkeys and mangroves, afternoon by the sea."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Indian Ocean', 'Zanzibar Coastal Boutique Resort', 'Breakfast, Lunch, Dinner', 'Traditional Boat', '{"en":{"title":"Coral Reef & Sandbank Excursion","description":"Boat excursion for reef snorkeling and a fresh coastal seafood lunch."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Nungwi Beach', 'Zanzibar Coastal Boutique Resort', 'Breakfast, Dinner', 'Dhow Sailboat', '{"en":{"title":"Beach Leisure & Sunset Dhow","description":"Relax on white sand before sailing out on a wooden dhow at dusk."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Departure","description":"Private transfer to Zanzibar Airport."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'mountain-trekking' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('kilimanjaro-lemosho-scenic-ascent', v_cat_id, v_media_id, 8, 7, 'Moshi / Kilimanjaro (JRO)', 'Expedition', 2950, 'USD', 'starting_from', 1, 8, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'kilimanjaro-lemosho-scenic-ascent';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Mount Kilimanjaro — Lemosho Scenic Ascent', 'Eight-day western ascent across rainforest, Shira Plateau, and alpine desert with gradual acclimatization to Uhuru Peak.', 'The Lemosho Route is widely loved for its sweeping wilderness views and gentle acclimatization profile, maximizing comfort and summit readiness.', ARRAY['Gradual 8-day acclimatization profile across five climate zones', 'Remote western rainforest approach and Shira Plateau crossing', 'Experienced mountain guides, porters, and full-board camp meals']::text[], ARRAY['Kilimanjaro park, camping & rescue fees, guides, porters, tents, mountain meals']::text[], ARRAY['International flights, high-altitude insurance, personal gear, crew gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Rainforest Zone', 'Mountain Camp', 'Lunch, Dinner', '4x4 Transfer & Trekking', '{"en":{"title":"Lemosho Gate to Mti Mkubwa","description":"Trek beneath ancient montane canopy to Big Tree Camp."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Shira Plateau', 'Mountain Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Mti Mkubwa to Shira 1","description":"Climb out of rainforest into open heather and moorland."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Shira Plateau', 'Mountain Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Shira 1 to Shira 2","description":"Gentle acclimatization hike across the high plateau."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Barranco Valley', 'Barranco Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Lava Tower to Barranco Camp","description":"Climb high past Lava Tower and descend to sleep low at Barranco."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Karanga Valley', 'Karanga Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Barranco Wall to Karanga","description":"Ascend the Barranco Wall with panoramic views toward Kibo."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Barafu Camp', 'Barafu Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Karanga to Barafu Base Camp","description":"Reach alpine desert base camp and rest ahead of summit night."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Uhuru Peak (5,895 m)', 'Mweka Camp', 'Breakfast, Lunch, Dinner', 'On Foot', '{"en":{"title":"Uhuru Peak Summit & Mweka Camp","description":"Midnight summit push to Africa’s roof, then descend to Mweka Camp."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Moshi', 'Departure / Optional Hotel', 'Breakfast, Lunch', 'On Foot & Private Transfer', '{"en":{"title":"Mweka Gate & Hotel Transfer","description":"Final rainforest descent and private transfer to Moshi."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'safari-zanzibar' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('family-safari-crater-and-zanzibar-shores', v_cat_id, v_media_id, 9, 8, 'Arusha', 'Mid-Range', 3640, 'USD', 'starting_from', 3, 8, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'family-safari-crater-and-zanzibar-shores';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Family Safari: Elephants, Crater & Zanzibar Shores', 'Unhurried driving days, family-friendly safari lodges, and calm Zanzibar swimming beaches crafted for all generations.', 'Thoughtfully paced for families traveling with children or grandparents — shorter game-drive hops, welcoming lodges with pools, and gentle Indian Ocean beach days.', ARRAY['Kid-friendly elephant and giraffe tracking in Tarangire & Manyara', 'Full-day Ngorongoro Crater wildlife picnic', 'Four relaxing beach nights in Zanzibar with calm swimming lagoons']::text[], ARRAY['Private 4x4 family vehicle, park fees, domestic flight to Zanzibar, family suites']::text[], ARRAY['International flights, visas, travel insurance, optional water sports']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Arusha', 'Family Garden Lodge', 'Dinner', 'Private Transfer', '{"en":{"title":"Arrival in Arusha","description":"Warm welcome and transfer to a peaceful family lodge with gardens."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Tarangire', 'Tarangire Family Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Elephants of Tarangire","description":"Gentle afternoon safari spotting elephants beneath giant baobabs."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Lake Manyara', 'Karatu Highlands Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Lake Manyara Wildlife & Treetops","description":"Spot baboons, hippos, and tree-climbing lions along the Rift Valley."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Ngorongoro Crater', 'Karatu Highlands Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Safari","description":"Descend into the crater for an unforgettable full-day family wildlife adventure."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Zanzibar', 'Zanzibar Family Beach Resort', 'Breakfast, Dinner', 'Regional Flight & Transfer', '{"en":{"title":"Fly to Zanzibar Coast","description":"Short flight to Zanzibar and transfer to your beachfront family resort."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Zanzibar', 'Zanzibar Family Beach Resort', 'Breakfast, Dinner', 'Private Vehicle', '{"en":{"title":"Jozani Forest Monkeys & Spice Farm","description":"Fun interactive morning meeting red colobus monkeys and tasting tropical fruits."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Zanzibar Coast', 'Zanzibar Family Beach Resort', 'Breakfast, Lunch, Dinner', 'Boat', '{"en":{"title":"Ocean Snorkeling & Sandbank Picnic","description":"Calm lagoon boat excursion suitable for swimmers of all ages."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Zanzibar Coast', 'Zanzibar Family Beach Resort', 'Breakfast, Dinner', 'At Leisure', '{"en":{"title":"Beach Leisure Day","description":"Relax by the pool or ocean before your farewell coastal dinner."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 9, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Departure","description":"Private airport transfer for your flight home."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'safari-zanzibar' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1456926631375-92c8ce872def%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('fly-in-serengeti-ngorongoro-zanzibar-express', v_cat_id, v_media_id, 5, 4, 'Zanzibar (ZNZ)', 'Luxury', 2680, 'USD', 'starting_from', 2, 6, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'fly-in-serengeti-ngorongoro-zanzibar-express';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Zanzibar Fly-In: Serengeti & Ngorongoro Express', 'Already staying in Zanzibar? Fly directly into the heart of the Serengeti for five seamless days of big-five wildlife.', 'Ideal for Zanzibar holidaymakers who want to add Tanzania’s premier mainland wildlife parks without long overland drives — departing directly from Zanzibar Airport.', ARRAY['Direct morning bush flight from Zanzibar straight into Seronera Airstrip', 'Two nights inside Serengeti National Park with private game drives', 'Full-day descent into Ngorongoro Crater before returning to Zanzibar or Arusha']::text[], ARRAY['Direct Zanzibar–Serengeti bush flight, private 4x4 safari, park fees, full-board camps']::text[], ARRAY['International flights, visa, travel insurance, gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Serengeti', 'Serengeti Tented Camp', 'Lunch, Dinner', 'Regional Flight & 4x4', '{"en":{"title":"Fly Direct from Zanzibar to Serengeti","description":"Morning flight from Zanzibar landing right on the savannah for afternoon game drives."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Serengeti', 'Serengeti Tented Camp', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Full Day Serengeti Big-Cat Tracking","description":"Sunrise and sunset game drives across central Serengeti plains."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Ngorongoro', 'Ngorongoro Rim Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Serengeti to Ngorongoro Highlands","description":"Morning wildlife viewing en route to the lush crater rim."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Ngorongoro Crater', 'Karatu Boutique Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Floor","description":"Descend into the caldera for dense wildlife sightings."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Arusha / Zanzibar', 'Departure', 'Breakfast', 'Private Transfer & Flight', '{"en":{"title":"Return Flight to Zanzibar or Arusha","description":"Transfer to Arusha Airport for your return flight to Zanzibar or international connection."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

DO $$
DECLARE v_tour_id uuid; v_cat_id uuid; v_media_id uuid;
BEGIN
  SELECT id INTO v_cat_id FROM public.tour_categories WHERE slug = 'cultural-experiences' LIMIT 1;
  SELECT id INTO v_media_id FROM public.media WHERE public_url = 'https://images.unsplash.com/photo-1526319238109-524eecb9b913?auto=format&fit=crop&w=1600&q=80' OR public_url LIKE 'https://images.unsplash.com/photo-1526319238109-524eecb9b913%' LIMIT 1;
  INSERT INTO public.tours (slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, tour_type, price, currency_code, pricing_basis, min_travelers, max_travelers, is_featured, status)
  VALUES ('cultural-savannah-and-swahili-coast-immersion', v_cat_id, v_media_id, 8, 7, 'Arusha', 'Mid-Range', 3420, 'USD', 'starting_from', 2, 8, true, 'published')
  ON CONFLICT (slug) DO NOTHING;
  SELECT id INTO v_tour_id FROM public.tours WHERE slug = 'cultural-savannah-and-swahili-coast-immersion';
  IF v_tour_id IS NOT NULL THEN
    INSERT INTO public.tour_translations (tour_id, language_code, title, short_description, full_description, highlights, included_services, excluded_services)
    VALUES (v_tour_id, 'en', 'Cultural Tanzania, Wildlife & Swahili Coast', 'Pair respectful mainland cultural visits and Ngorongoro wildlife with Zanzibar’s centuries-old Swahili traditions.', 'Crafted for curious travelers who want to connect with Tanzania’s people, heritage, and culinary traditions alongside classic wildlife viewing.', ARRAY['Guided village market and banana-plantation walk in Mto wa Mbu', 'Ngorongoro Crater game drive and highlands cultural encounters', 'Stone Town architecture walk, spice cooking class, and coastal stays']::text[], ARRAY['Private 4x4 safari, cultural guides, park fees, flight to Zanzibar, boutique stays']::text[], ARRAY['International flights, visa, travel insurance, gratuities']::text[])
    ON CONFLICT (tour_id, language_code) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 1, 'Mto wa Mbu', 'Highlands Lodge', 'Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Arusha to Mto wa Mbu Village","description":"Explore local crafts, banana farms, and enjoy a freshly prepared Swahili lunch."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 2, 'Lake Eyasi', 'Karatu Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Lake Eyasi Cultural Morning","description":"Respectful, locally guided cultural visit in the Rift Valley."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 3, 'Ngorongoro Crater', 'Karatu Lodge', 'Breakfast, Picnic Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Ngorongoro Crater Wildlife","description":"Full day exploring the extraordinary wildlife of Ngorongoro Crater."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 4, 'Tarangire', 'Tarangire Lodge', 'Breakfast, Lunch, Dinner', '4x4 Safari Vehicle', '{"en":{"title":"Tarangire National Park","description":"Full day among Tarangire’s baobabs and elephant families."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 5, 'Stone Town', 'Stone Town Heritage Hotel', 'Breakfast, Dinner', 'Regional Flight & Transfer', '{"en":{"title":"Fly to Zanzibar & Stone Town","description":"Fly to Zanzibar and settle into the historic heart of Stone Town."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 6, 'Zanzibar', 'Zanzibar Beach Resort', 'Breakfast, Lunch, Dinner', 'Private Vehicle', '{"en":{"title":"Stone Town Heritage & Swahili Cooking","description":"Morning architectural walk followed by an aromatic spice farm and cooking session."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 7, 'Zanzibar Coast', 'Zanzibar Beach Resort', 'Breakfast, Dinner', 'At Leisure', '{"en":{"title":"Indian Ocean Coastal Day","description":"Unwind along the beach with an optional traditional dhow sail."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
    INSERT INTO public.tour_itinerary_days (tour_id, day_number, destination_label, accommodation_label, meals, transportation, translations)
    VALUES (v_tour_id, 8, 'Zanzibar Airport (ZNZ)', 'Departure', 'Breakfast', 'Private Transfer', '{"en":{"title":"Departure","description":"Private transfer to Zanzibar Airport."}}'::jsonb)
    ON CONFLICT (tour_id, day_number) DO NOTHING;
  END IF;
END $$;

-- ==========================================
-- 3. FAQS
-- ==========================================
INSERT INTO public.faqs (category, language_code, question, answer, sort_order, is_published)
SELECT 'Booking & Planning', 'en', 'How does the booking and quotation process work?', 'You can either submit a booking request on a specific tour page or complete our Tailor-Made Inquiry form. Our team reviews availability, confirms accommodations and logistics, and sends a detailed itemized quotation before any payment is required.', 1, true
WHERE NOT EXISTS (SELECT 1 FROM public.faqs WHERE language_code = 'en' AND question = 'How does the booking and quotation process work?');
INSERT INTO public.faqs (category, language_code, question, answer, sort_order, is_published)
SELECT 'Booking & Planning', 'en', 'Can every itinerary be customized to our dates and travel style?', 'Yes. All itineraries can be adjusted in duration, accommodation tier, pacing, and destination combinations — including seamless connections between mainland safaris and Zanzibar.', 2, true
WHERE NOT EXISTS (SELECT 1 FROM public.faqs WHERE language_code = 'en' AND question = 'Can every itinerary be customized to our dates and travel style?');
INSERT INTO public.faqs (category, language_code, question, answer, sort_order, is_published)
SELECT 'Travel Practicalities', 'en', 'Do I need a visa to visit Tanzania and Zanzibar?', 'Many international travelers require a Tanzanian tourist visa, which can be applied for online through the official Tanzania Immigration e-Visa portal prior to travel. Always confirm current entry and Zanzibar travel insurance requirements with your embassy before departure.', 3, true
WHERE NOT EXISTS (SELECT 1 FROM public.faqs WHERE language_code = 'en' AND question = 'Do I need a visa to visit Tanzania and Zanzibar?');
INSERT INTO public.faqs (category, language_code, question, answer, sort_order, is_published)
SELECT 'Payments & Currencies', 'en', 'Which currencies are supported for quotations?', 'Quotations are prepared clearly in USD, EUR, or TZS depending on your preference and applicable park or supplier billing terms, with transparent deposit and balance schedules.', 4, true
WHERE NOT EXISTS (SELECT 1 FROM public.faqs WHERE language_code = 'en' AND question = 'Which currencies are supported for quotations?');