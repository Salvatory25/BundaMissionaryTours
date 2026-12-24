import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CustomerContactActions } from '@/components/admin/CustomerContactActions';
import { supabase } from '@/lib/supabase';
import { formatMoney } from '@/lib/currency';
import { useAuth } from '@/features/auth/AuthContext';

const BOOKING_STATUSES = [
  'pending',
  'awaiting_quotation',
  'quotation_sent',
  'awaiting_payment',
  'partially_paid',
  'confirmed',
  'completed',
  'cancelled',
  'refunded',
] as const;

export function AdminBookingsPage() {
  const qc = useQueryClient();
  const { user } = useAuth();

  const { data: bookings = [] } = useQuery({
    queryKey: ['admin-bookings'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('bookings')
        .select('*, customers(full_name, email, phone, country)')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      if (!supabase) return;
      const patch: Record<string, unknown> = { status };
      if (status === 'confirmed') {
        patch.confirmed_by = user?.id || null;
        patch.confirmed_at = new Date().toISOString();
      }
      await supabase.from('bookings').update(patch).eq('id', id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-bookings'] });
      qc.invalidateQueries({ queryKey: ['admin-overview'] });
    },
  });

  const deleteBooking = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase.from('bookings').delete().eq('id', id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-bookings'] });
      qc.invalidateQueries({ queryKey: ['admin-overview'] });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Customers &amp; Bookings</p>
        <h1 className="editorial-heading-md text-forest-950">Tour Bookings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Bookings ({bookings.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {bookings.length === 0 ? (
            <p className="text-sm text-charcoal-500">No bookings recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-ivory-300 text-xs uppercase tracking-widecaps text-charcoal-500">
                  <tr>
                    <th className="py-3 pr-4">Reference</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Start Date</th>
                    <th className="py-3 pr-4">Guests</th>
                    <th className="py-3 pr-4">Total / Paid</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {bookings.map((b) => {
                    const cust = b.customers as { full_name?: string; email?: string; phone?: string } | null;
                    return (
                      <tr key={b.id}>
                        <td className="py-3.5 pr-4 font-mono text-xs font-medium text-forest-950">
                          {b.reference_code}
                        </td>
                        <td className="py-3.5 pr-4 space-y-1.5">
                          <div>
                            <p className="font-medium text-forest-950">{cust?.full_name || '—'}</p>
                            <p className="text-xs text-charcoal-500">{cust?.email}</p>
                          </div>
                          {cust?.full_name && (
                            <CustomerContactActions
                              customerId={b.customer_id}
                              fullName={cust.full_name}
                              email={cust.email}
                              phone={cust.phone}
                              referenceCode={b.reference_code}
                              showQuoteButton={false}
                            />
                          )}
                        </td>
                        <td className="py-3.5 pr-4">{b.travel_start_date}</td>
                        <td className="py-3.5 pr-4">
                          {b.adults}A / {b.children}C
                        </td>
                        <td className="py-3.5 pr-4">
                          <div>{formatMoney(b.total_amount, b.currency_code) || 'Awaiting Quote'}</div>
                          <div className="text-xs text-charcoal-400">
                            Paid: {formatMoney(b.paid_amount, b.currency_code) || '0'}
                          </div>
                        </td>
                        <td className="py-3.5">
                          <div className="flex items-center gap-2">
                            <Badge variant={b.status === 'confirmed' ? 'default' : 'ivory'}>
                              {b.status}
                            </Badge>
                            <select
                              value={b.status}
                              onChange={(e) =>
                                updateStatus.mutate({ id: b.id, status: e.target.value })
                              }
                              className="h-8 border border-ivory-300 bg-ivory-50 px-2 text-xs"
                            >
                              {BOOKING_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <Button
                              variant="ghost"
                              size="icon"
                              title="Delete booking"
                              onClick={() => deleteBooking.mutate(b.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
