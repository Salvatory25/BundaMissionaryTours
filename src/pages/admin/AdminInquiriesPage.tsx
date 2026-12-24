import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CustomerContactActions } from '@/components/admin/CustomerContactActions';
import { supabase } from '@/lib/supabase';

const INQUIRY_STATUSES = ['new', 'in_review', 'quoted', 'converted', 'closed', 'spam'] as const;

export function AdminInquiriesPage() {
  const qc = useQueryClient();

  const { data: inquiries = [] } = useQuery({
    queryKey: ['admin-inquiries'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      if (!supabase) return;
      await supabase.from('inquiries').update({ status }).eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-inquiries'] }),
  });

  const deleteInquiry = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase.from('inquiries').delete().eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-inquiries'] }),
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Customers &amp; Bookings</p>
        <h1 className="editorial-heading-md text-forest-950">Quote Requests &amp; Visitor Leads</h1>
        <p className="text-sm text-charcoal-500 mt-1">
          Every visitor who requests a quote, sends a Tailor-Made trip inquiry, submits the Contact form, or leaves their details in the Travel Concierge chat appears here.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Customer Inquiries ({inquiries.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {inquiries.length === 0 ? (
            <p className="text-sm text-charcoal-500">No inquiries submitted yet.</p>
          ) : (
            <div className="divide-y divide-ivory-200">
              {inquiries.map((inq) => (
                <div key={inq.id} className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-forest-900">
                        {inq.reference_code}
                      </span>
                      <Badge variant="gold">{inq.status}</Badge>
                      <span className="text-xs text-charcoal-400">{inq.country}</span>
                    </div>
                    <p className="font-medium text-forest-950">
                      {inq.full_name} · <span className="text-charcoal-500 font-normal">{inq.email}</span>
                    </p>
                    <p className="text-xs text-charcoal-600">
                      Dates: {inq.arrival_date || 'Flexible'} → {inq.departure_date || 'Flexible'} ·{' '}
                      {inq.adults} Adults, {inq.children} Children · Budget: {inq.budget_range || '—'}
                    </p>
                    {inq.special_requests && (
                      <p className="text-xs text-charcoal-500 italic">"{inq.special_requests}"</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <CustomerContactActions
                      customerId={inq.customer_id}
                      inquiryId={inq.id}
                      fullName={inq.full_name}
                      email={inq.email}
                      phone={inq.phone}
                      referenceCode={inq.reference_code}
                    />
                    <select
                      value={inq.status}
                      onChange={(e) => updateStatus.mutate({ id: inq.id, status: e.target.value })}
                      className="h-8 border border-ivory-300 bg-ivory-50 px-2.5 text-xs"
                    >
                      {INQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Delete inquiry"
                      onClick={() => deleteInquiry.mutate(inq.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
