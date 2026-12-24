// Supabase Edge Function: proposal-access
// Serves an immutable, token-scoped quotation proposal snapshot to the client
// without exposing any customer or quotation tables publicly via PostgREST.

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
    const url = new URL(req.url);
    const token = url.searchParams.get('token')?.trim();

    if (!token || token.length < 32) {
      return new Response(JSON.stringify({ error: 'Invalid proposal token' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: quotation, error } = await supabase
      .from('quotations')
      .select(
        `
        id, reference_code, title, status, current_version_number,
        customers(full_name, country),
        quotation_versions(
          id, version_number, currency_code, subtotal, discount_amount, total_amount,
          deposit_percentage, payment_terms, valid_until, cover_image_url, overview,
          itinerary_snapshot, inclusions, exclusions, sent_at,
          quotation_items(item_type, description, quantity, unit_price, line_total, sort_order)
        )
      `
      )
      .eq('public_token', token)
      .single();

    if (error || !quotation) {
      return new Response(JSON.stringify({ error: 'Proposal not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Mark quotation as viewed if currently sent
    if (quotation.status === 'sent') {
      await supabase
        .from('quotations')
        .update({ status: 'viewed' })
        .eq('id', quotation.id);
    }

    return new Response(JSON.stringify({ proposal: quotation }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unable to load proposal' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
