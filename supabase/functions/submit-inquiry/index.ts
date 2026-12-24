// Supabase Edge Function: submit-inquiry
// Validates public inquiries, deduplicates customers, saves to PostgreSQL,
// creates staff notification, and logs email dispatch (if configured).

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

    // Spam honeypot check
    if (body.websiteHoneypot || body.honeypot) {
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const country = String(body.country || '').trim();

    if (fullName.length < 2 || !email.includes('@')) {
      return new Response(JSON.stringify({ error: 'Valid name and email are required.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Upsert / deduplicate customer by lowercase email
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('id')
      .ilike('email', email)
      .maybeSingle();

    let customerId = existingCustomer?.id;
    if (!customerId) {
      const { data: newCustomer, error: custErr } = await supabase
        .from('customers')
        .insert({
          full_name: fullName,
          email,
          phone: phone || null,
          country: country || null,
          preferred_language: ['en', 'fr', 'de'].includes(body.language) ? body.language : 'en',
        })
        .select('id')
        .single();
      if (custErr) throw custErr;
      customerId = newCustomer.id;
    }

    const referenceCode = `BMT-INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const { data: inquiry, error: inqErr } = await supabase
      .from('inquiries')
      .insert({
        reference_code: referenceCode,
        customer_id: customerId,
        full_name: fullName,
        email,
        phone: phone || null,
        country: country || null,
        arrival_date: body.arrivalDate || null,
        departure_date: body.departureDate || null,
        adults: Math.max(1, Number(body.adults) || 1),
        children: Math.max(0, Number(body.children) || 0),
        desired_experiences: Array.isArray(body.experiences) ? body.experiences : [],
        budget_range: body.budgetRange || null,
        accommodation_preference: body.accommodationStyle || null,
        special_requests: body.specialRequests || null,
        language_code: ['en', 'fr', 'de'].includes(body.language) ? body.language : 'en',
        status: 'new',
      })
      .select('id, reference_code')
      .single();

    if (inqErr) throw inqErr;

    await supabase.from('notifications').insert({
      type: 'new_inquiry',
      title: `New Inquiry ${referenceCode}`,
      body: `${fullName} (${country || 'International'}) submitted a travel inquiry.`,
      entity_type: 'inquiry',
      entity_id: inquiry.id,
    });

    await supabase.from('email_logs').insert({
      recipient_email: email,
      template_key: 'inquiry_acknowledgment',
      subject: `We received your inquiry (${referenceCode}) — Bunda Missionary Tours`,
      status: Deno.env.get('RESEND_API_KEY') ? 'queued' : 'skipped_unconfigured',
      metadata: { inquiry_id: inquiry.id, reference_code: referenceCode },
    });

    return new Response(JSON.stringify({ reference_code: inquiry.reference_code }), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Submission failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
