// Supabase Edge Function: submit-booking
// Server-side validated booking request creation.
// Never trusts client-submitted prices; never auto-confirms bookings.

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
    if (body.honeypot) {
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const travelStartDate = String(body.travelStartDate || '').trim();
    const adults = Math.max(1, Number(body.adults) || 1);
    const children = Math.max(0, Number(body.children) || 0);

    if (fullName.length < 2 || !email.includes('@') || !travelStartDate) {
      return new Response(
        JSON.stringify({ error: 'Name, email, and preferred travel date are required.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Look up tour server-side to verify authoritative pricing
    const { data: tour } = await supabase
      .from('tours')
      .select('id, price, currency_code, pricing_basis, duration_days')
      .eq('slug', body.tourSlug)
      .eq('status', 'published')
      .maybeSingle();

    let computedTotal: number | null = null;
    if (tour?.price !== null && tour?.price !== undefined) {
      computedTotal =
        tour.pricing_basis === 'per_person'
          ? Number(tour.price) * (adults + children)
          : Number(tour.price);
    }

    // Deduplicate customer
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('id')
      .ilike('email', email)
      .maybeSingle();

    let customerId = existingCustomer?.id;
    if (!customerId) {
      const { data: created, error: custErr } = await supabase
        .from('customers')
        .insert({
          full_name: fullName,
          email,
          phone: body.phone || null,
          country: body.country || null,
          nationality: body.nationality || null,
          preferred_language: ['en', 'fr', 'de'].includes(body.language) ? body.language : 'en',
        })
        .select('id')
        .single();
      if (custErr) throw custErr;
      customerId = created.id;
    }

    const referenceCode = `BMT-BK-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const { data: booking, error: bkErr } = await supabase
      .from('bookings')
      .insert({
        reference_code: referenceCode,
        customer_id: customerId,
        tour_id: tour?.id || null,
        travel_start_date: travelStartDate,
        adults,
        children,
        currency_code: tour?.currency_code || 'USD',
        total_amount: computedTotal,
        special_requests: body.specialRequests || null,
        status: computedTotal !== null ? 'pending' : 'awaiting_quotation',
      })
      .select('id, reference_code, status')
      .single();

    if (bkErr) throw bkErr;

    await supabase.from('travelers').insert({
      booking_id: booking.id,
      full_name: fullName,
      traveler_type: 'adult',
      nationality: body.nationality || null,
      is_lead: true,
    });

    await supabase.from('notifications').insert({
      type: 'new_booking',
      title: `New Booking Request ${referenceCode}`,
      body: `${fullName} requested a booking starting ${travelStartDate} (${adults} adults, ${children} children).`,
      entity_type: 'booking',
      entity_id: booking.id,
    });

    return new Response(
      JSON.stringify({ reference_code: booking.reference_code, status: booking.status }),
      { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Booking submission failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
