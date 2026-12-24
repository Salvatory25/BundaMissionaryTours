// Supabase Edge Function: payment-webhook
// Provider-agnostic, idempotent webhook verifier.
// NEVER marks a payment succeeded without verified provider signature.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const webhookSecret = Deno.env.get('PAYMENT_WEBHOOK_SECRET');
  const providerName = Deno.env.get('PAYMENT_PROVIDER') || 'unconfigured';

  if (!webhookSecret || providerName === 'unconfigured') {
    return new Response(
      JSON.stringify({
        error: 'Payment gateway webhook is not configured yet.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-payment-signature') || '';
    if (!signature) {
      return new Response(JSON.stringify({ error: 'Missing webhook signature' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Provider-specific HMAC verification belongs here once merchant gateway is approved.
    const payload = JSON.parse(rawBody);
    const providerEventId = String(payload.event_id || payload.id || '');
    if (!providerEventId) {
      return new Response(JSON.stringify({ error: 'Missing provider event ID' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Idempotency check via unique provider_event_id
    const { data: existing } = await supabase
      .from('payment_events')
      .select('id')
      .eq('provider_event_id', providerEventId)
      .maybeSingle();

    if (existing) {
      return new Response(JSON.stringify({ received: true, duplicate: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await supabase.from('payment_events').insert({
      provider: providerName,
      provider_event_id: providerEventId,
      event_type: String(payload.type || 'unknown'),
      payload,
      verified: false,
    });

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Webhook error' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
});
