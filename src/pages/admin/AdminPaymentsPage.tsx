import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPaymentGatewayStatus } from '@/features/payments/paymentAdapter';
import { formatMoney } from '@/lib/currency';
import { supabase } from '@/lib/supabase';

export function AdminPaymentsPage() {
  const gateway = getPaymentGatewayStatus();

  const { data: payments = [] } = useQuery({
    queryKey: ['admin-payments'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('payments')
        .select('*, bookings(reference_code), customers(full_name)')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Financial Operations</p>
          <h1 className="editorial-heading-md text-forest-950">Payment Management</h1>
        </div>
        <Badge variant={gateway.configured ? 'default' : 'demo'}>{gateway.label}</Badge>
      </div>

      {!gateway.configured && (
        <div className="flex items-start gap-3 border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium">Online Payment Gateway Awaiting Configuration</p>
            <p className="text-xs leading-relaxed">
              The provider-agnostic payment schema, idempotent webhook handler
              (<code>supabase/functions/payment-webhook</code>), and deposit/balance tracking are
              ready. Once Bunda Missionary Tours selects an approved merchant provider (e.g.,
              Pesapal, DPO Group, Flutterwave, or Stripe) and supplies sandbox credentials, bind
              the server-side webhook secret and set <code>VITE_PAYMENT_MODE=sandbox</code> to
              test before live operation.
            </p>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-gold-600" />
            Transactions ({payments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="text-sm text-charcoal-500">No payment transactions recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-ivory-300 text-xs uppercase tracking-widecaps text-charcoal-500">
                  <tr>
                    <th className="py-3 pr-4">Reference</th>
                    <th className="py-3 pr-4">Booking</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Type</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {payments.map((p) => {
                    const bk = p.bookings as { reference_code?: string } | null;
                    const cust = p.customers as { full_name?: string } | null;
                    return (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-mono text-xs">{p.payment_reference}</td>
                        <td className="py-3 pr-4 font-mono text-xs">{bk?.reference_code || '—'}</td>
                        <td className="py-3 pr-4">{cust?.full_name || '—'}</td>
                        <td className="py-3 pr-4 capitalize">{p.payment_type}</td>
                        <td className="py-3 pr-4 font-medium">{formatMoney(p.amount, p.currency_code)}</td>
                        <td className="py-3">
                          <Badge variant={p.status === 'succeeded' ? 'default' : 'ivory'}>
                            {p.status}
                          </Badge>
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
