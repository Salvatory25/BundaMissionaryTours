import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

/**
 * Automated Daily Website Report & Supabase Keep-Alive
 * - Computes real daily metrics (visitors, inquiries, bookings, customers, tours, quotations)
 * - Writes/updates today's row in public.daily_reports (real DB read + write keeps Supabase active)
 * - Optionally emails the daily report via Resend if RESEND_API_KEY & ADMIN_REPORT_EMAIL are configured
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const startedAt = Date.now();
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Missing Supabase server credentials' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const supabase = createClient(supabaseUrl, serviceKey);

  try {
    // Calculate today's date in Zanzibar / East Africa Time (UTC+3)
    const now = new Date();
    const eatNow = new Date(now.getTime() + 3 * 60 * 60 * 1000);
    const reportDate = eatNow.toISOString().slice(0, 10); // YYYY-MM-DD in EAT
    const startOfDayUtc = new Date(`${reportDate}T00:00:00+03:00`).toISOString();

    const [
      visitorsTodayRes,
      totalVisitorsRes,
      inquiriesTodayRes,
      pendingInquiriesRes,
      bookingsTodayRes,
      pendingBookingsRes,
      confirmedBookingsRes,
      customersTodayRes,
      totalCustomersRes,
      publishedToursRes,
      quotationsTodayRes,
    ] = await Promise.all([
      supabase
        .from('page_visits')
        .select('id', { count: 'exact', head: true })
        .gte('visited_at', startOfDayUtc),
      supabase.from('page_visits').select('id', { count: 'exact', head: true }),
      supabase
        .from('inquiries')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', startOfDayUtc),
      supabase
        .from('inquiries')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'new'),
      supabase
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', startOfDayUtc),
      supabase
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .in('status', ['pending', 'awaiting_quotation', 'quotation_sent', 'awaiting_payment']),
      supabase
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'confirmed'),
      supabase
        .from('customers')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', startOfDayUtc),
      supabase.from('customers').select('id', { count: 'exact', head: true }),
      supabase
        .from('tours')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'published'),
      supabase
        .from('quotations')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', startOfDayUtc),
    ]);

    const visitorsToday = visitorsTodayRes.count ?? 0;
    const totalVisitors = totalVisitorsRes.count ?? 0;
    const inquiriesToday = inquiriesTodayRes.count ?? 0;
    const pendingInquiries = pendingInquiriesRes.count ?? 0;
    const bookingsToday = bookingsTodayRes.count ?? 0;
    const pendingBookings = pendingBookingsRes.count ?? 0;
    const confirmedBookings = confirmedBookingsRes.count ?? 0;
    const newCustomersToday = customersTodayRes.count ?? 0;
    const totalCustomers = totalCustomersRes.count ?? 0;
    const publishedTours = publishedToursRes.count ?? 0;
    const quotationsToday = quotationsTodayRes.count ?? 0;
    const dbLatencyMs = Date.now() - startedAt;

    const summaryText =
      `Daily Report (${reportDate} EAT): ${visitorsToday} page views today (${totalVisitors} total), ` +
      `${inquiriesToday} new quote requests (${pendingInquiries} awaiting reply), ` +
      `${bookingsToday} new bookings (${pendingBookings} pending, ${confirmedBookings} confirmed), ` +
      `${newCustomersToday} new customers (${totalCustomers} total), ` +
      `${quotationsToday} quotations created, and ${publishedTours} live tours. Database healthy (${dbLatencyMs}ms).`;

    const { data: report, error: upsertErr } = await supabase
      .from('daily_reports')
      .upsert(
        {
          report_date: reportDate,
          visitors_today: visitorsToday,
          total_visitors: totalVisitors,
          inquiries_today: inquiriesToday,
          pending_inquiries: pendingInquiries,
          bookings_today: bookingsToday,
          pending_bookings: pendingBookings,
          confirmed_bookings: confirmedBookings,
          new_customers_today: newCustomersToday,
          total_customers: totalCustomers,
          published_tours: publishedTours,
          quotations_today: quotationsToday,
          db_latency_ms: dbLatencyMs,
          summary_text: summaryText,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'report_date' }
      )
      .select('*')
      .single();

    if (upsertErr) throw upsertErr;

    // Optional email delivery if Resend credentials are configured in Supabase secrets
    const resendKey = Deno.env.get('RESEND_API_KEY');
    const adminEmail = Deno.env.get('ADMIN_REPORT_EMAIL');
    let emailSent = false;

    if (resendKey && adminEmail) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: Deno.env.get('RESEND_FROM_EMAIL') || 'reports@bundamissionary.com',
          to: [adminEmail],
          subject: `Bunda Missionary Tours — Daily Website Report (${reportDate})`,
          text: summaryText,
        }),
      });
      emailSent = emailRes.ok;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        report_date: reportDate,
        db_responsive: true,
        db_latency_ms: dbLatencyMs,
        email_sent: emailSent,
        report,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to generate daily report',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
