import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Compass,
  CreditCard,
  Inbox,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface OverviewMetrics {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  newInquiries: number;
  publishedTours: number;
  totalCustomers: number;
  pendingPayments: number;
  upcomingTrips: { id: string; reference_code: string; travel_start_date: string; status: string }[];
  recentInquiries: { id: string; reference_code: string; full_name: string; status: string; created_at: string }[];
}

async function fetchOverviewMetrics(): Promise<OverviewMetrics> {
  if (!supabase) {
    return {
      totalBookings: 0,
      pendingBookings: 0,
      confirmedBookings: 0,
      newInquiries: 0,
      publishedTours: 0,
      totalCustomers: 0,
      pendingPayments: 0,
      upcomingTrips: [],
      recentInquiries: [],
    };
  }

  const today = new Date().toISOString().slice(0, 10);

  const [
    totalBookingsRes,
    pendingBookingsRes,
    confirmedBookingsRes,
    newInquiriesRes,
    publishedToursRes,
    customersRes,
    pendingPaymentsRes,
    upcomingRes,
    recentInqRes,
  ] = await Promise.all([
    supabase.from('bookings').select('id', { count: 'exact', head: true }),
    supabase.from('bookings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('bookings').select('id', { count: 'exact', head: true }).eq('status', 'confirmed'),
    supabase.from('inquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('tours').select('id', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('customers').select('id', { count: 'exact', head: true }),
    supabase.from('payments').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase
      .from('bookings')
      .select('id, reference_code, travel_start_date, status')
      .gte('travel_start_date', today)
      .order('travel_start_date', { ascending: true })
      .limit(5),
    supabase
      .from('inquiries')
      .select('id, reference_code, full_name, status, created_at')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  return {
    totalBookings: totalBookingsRes.count ?? 0,
    pendingBookings: pendingBookingsRes.count ?? 0,
    confirmedBookings: confirmedBookingsRes.count ?? 0,
    newInquiries: newInquiriesRes.count ?? 0,
    publishedTours: publishedToursRes.count ?? 0,
    totalCustomers: customersRes.count ?? 0,
    pendingPayments: pendingPaymentsRes.count ?? 0,
    upcomingTrips: upcomingRes.data ?? [],
    recentInquiries: recentInqRes.data ?? [],
  };
}

export function AdminOverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-overview'],
    queryFn: fetchOverviewMetrics,
  });

  const stats = [
    { label: 'Total Bookings', value: data?.totalBookings ?? 0, sub: `${data?.pendingBookings ?? 0} pending · ${data?.confirmedBookings ?? 0} confirmed`, icon: CalendarCheck },
    { label: 'New Inquiries', value: data?.newInquiries ?? 0, sub: 'Awaiting staff review', icon: Inbox },
    { label: 'Published Tours', value: data?.publishedTours ?? 0, sub: 'Live on public site', icon: Compass },
    { label: 'Customers', value: data?.totalCustomers ?? 0, sub: 'Deduplicated profiles', icon: Users },
    { label: 'Pending Payments', value: data?.pendingPayments ?? 0, sub: 'Awaiting settlement', icon: CreditCard },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Operations Dashboard</p>
          <h1 className="editorial-heading-md text-forest-950">Overview</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="primary" size="sm">
            <Link to="/admin/quotations">New Quotation</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/tours">Manage Tours</Link>
          </Button>
        </div>
      </div>

      {!isSupabaseConfigured && (
        <div className="border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <strong>Live Database Not Connected Yet:</strong> All metrics below show <code>0</code>{' '}
          (no fabricated statistics). Connect your development Supabase project in{' '}
          <code>.env.local</code> and run the migrations in <code>supabase/migrations/</code> to
          display live bookings, inquiries, and revenue data.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                <p className="text-xs font-medium uppercase tracking-widecaps text-charcoal-500">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-gold-600" />
              </CardHeader>
              <CardContent>
                <p className="font-serif text-3xl font-semibold text-forest-950">
                  {isLoading ? '—' : stat.value}
                </p>
                <p className="text-xs text-charcoal-400 mt-1">{stat.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Upcoming Trips</CardTitle>
          </CardHeader>
          <CardContent>
            {data?.upcomingTrips && data.upcomingTrips.length > 0 ? (
              <ul className="divide-y divide-ivory-300 text-sm">
                {data.upcomingTrips.map((trip) => (
                  <li key={trip.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-mono font-medium text-forest-950">{trip.reference_code}</p>
                      <p className="text-xs text-charcoal-500">Starts {trip.travel_start_date}</p>
                    </div>
                    <Badge variant="ivory">{trip.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-charcoal-500">No upcoming trips scheduled yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            {data?.recentInquiries && data.recentInquiries.length > 0 ? (
              <ul className="divide-y divide-ivory-300 text-sm">
                {data.recentInquiries.map((inq) => (
                  <li key={inq.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-forest-950">{inq.full_name}</p>
                      <p className="text-xs font-mono text-charcoal-500">{inq.reference_code}</p>
                    </div>
                    <Badge variant="gold">{inq.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-charcoal-500">No inquiries recorded yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
