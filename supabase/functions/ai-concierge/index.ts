// Supabase Edge Function: ai-concierge
// Grounded Bunda Missionary Tours AI Travel Concierge.
// Uses ONLY verified business facts and live published tours from PostgreSQL.
// Never invents prices, reviews, certifications, or business claims.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const message = String(body.message || '').trim().slice(0, 800);
    const language = ['en', 'fr', 'de'].includes(body.language) ? body.language : 'en';

    if (!message) {
      return new Response(JSON.stringify({ error: 'Message is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Fetch live published tours & public settings to ground the AI strictly on Bunda's real data
    const [{ data: tours }, { data: settings }] = await Promise.all([
      supabase
        .from('tours')
        .select('slug, duration_days, duration_nights, starting_location, price, currency_code, pricing_basis, tour_translations(language_code, title, short_description)')
        .eq('status', 'published')
        .limit(12),
      supabase.from('site_settings').select('key, value').eq('is_public', true),
    ]);

    const geminiKey = Deno.env.get('GEMINI_API_KEY');

    if (geminiKey) {
      const systemPrompt = [
        'You are the official Travel Concierge for Bunda Missionary Tours, a tourism and safari company based in Arusha, Tanzania.',
        `Respond warmly, concisely (2-4 sentences), and professionally in language code "${language}".`,
        'STRICT RULES:',
        '- Never invent prices, discounts, certifications, awards, fleet counts, or testimonials.',
        '- If a tour has no listed price, explain that Bunda Missionary Tours prepares custom itemized quotations in USD, EUR, or TZS after reviewing dates and preferences.',
        '- Always invite the traveler to share their dates/group size or request a custom proposal.',
        `Live published tours: ${JSON.stringify(tours || [])}`,
        `Public company settings: ${JSON.stringify(settings || [])}`,
      ].join('\n');

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: message }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 280 },
          }),
        }
      );

      if (geminiRes.ok) {
        const geminiJson = await geminiRes.json();
        const replyText =
          geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
        if (replyText) {
          return new Response(
            JSON.stringify({
              reply: replyText,
              poweredBy: 'gemini',
              ctaLabel: 'Plan Your Journey',
              ctaPath: '/tailor-made',
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      }
    }

    // Grounded fallback when GEMINI_API_KEY is not yet configured in Supabase secrets
    return new Response(
      JSON.stringify({
        reply:
          'Karibu! Bunda Missionary Tours plans custom Tanzania wildlife safaris, Zanzibar island stays, and Kilimanjaro climbs from our base in Arusha, Tanzania. Share your preferred dates and travel style and our team will prepare a personalized itemized quotation.',
        poweredBy: 'grounded-fallback',
        ctaLabel: 'Start Custom Inquiry',
        ctaPath: '/tailor-made',
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Concierge error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
