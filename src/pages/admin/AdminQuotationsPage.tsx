import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, ExternalLink, Plus, Printer, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { formatMoney } from '@/lib/currency';

interface QuoteLineItem {
  item_type: 'tour_package' | 'accommodation' | 'activity' | 'transport' | 'park_fee' | 'optional_extra';
  description: string;
  quantity: number;
  unit_price: number;
}

export function AdminQuotationsPage() {
  const [searchParams] = useSearchParams();
  const qc = useQueryClient();

  const [customerId, setCustomerId] = useState(searchParams.get('customer') || '');
  const [inquiryId] = useState(searchParams.get('inquiry') || '');
  const [title, setTitle] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [discount, setDiscount] = useState(0);
  const [depositPct, setDepositPct] = useState(30);
  const [validUntil, setValidUntil] = useState('');
  const [paymentTerms, setPaymentTerms] = useState(
    '30% deposit required upon acceptance to secure lodges and park permits. Remaining 70% balance due 30 days prior to arrival.'
  );
  const [overview, setOverview] = useState('');
  const [items, setItems] = useState<QuoteLineItem[]>([
    { item_type: 'tour_package', description: 'Private Safari & Zanzibar Package', quantity: 2, unit_price: 0 },
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: customers = [] } = useQuery({
    queryKey: ['admin-customers-select'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase.from('customers').select('id, full_name, email').order('full_name');
      return data ?? [];
    },
  });

  const { data: quotations = [] } = useQuery({
    queryKey: ['admin-quotations'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('quotations')
        .select('*, customers(full_name, email), quotation_versions(id, version_number, currency_code, total_amount, is_locked, valid_until)')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
  const total = Math.max(0, subtotal - discount);

  const addItem = () =>
    setItems((prev) => [
      ...prev,
      { item_type: 'accommodation', description: '', quantity: 1, unit_price: 0 },
    ]);

  const updateItem = (idx: number, patch: Partial<QuoteLineItem>) =>
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));

  const removeItem = (idx: number) => setItems((prev) => prev.filter((_, i) => i !== idx));

  const createQuotation = useMutation({
    mutationFn: async () => {
      setError(null);
      if (!supabase) throw new Error('Supabase not configured.');
      if (!customerId || !title.trim()) throw new Error('Select a customer and enter a proposal title.');

      const referenceCode = `BMT-QT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      const { data: quote, error: qErr } = await supabase
        .from('quotations')
        .insert({
          reference_code: referenceCode,
          customer_id: customerId,
          inquiry_id: inquiryId || null,
          title: title.trim(),
          status: 'draft',
          current_version_number: 1,
        })
        .select('id')
        .single();
      if (qErr) throw qErr;

      const { data: version, error: vErr } = await supabase
        .from('quotation_versions')
        .insert({
          quotation_id: quote.id,
          version_number: 1,
          currency_code: currency,
          subtotal,
          discount_amount: discount,
          total_amount: total,
          deposit_percentage: depositPct,
          payment_terms: paymentTerms,
          valid_until: validUntil || null,
          overview: overview.trim() || null,
          is_locked: false,
        })
        .select('id')
        .single();
      if (vErr) throw vErr;

      const lineRows = items
        .filter((it) => it.description.trim())
        .map((it, idx) => ({
          quotation_version_id: version.id,
          item_type: it.item_type,
          description: it.description.trim(),
          quantity: it.quantity,
          unit_price: it.unit_price,
          line_total: it.quantity * it.unit_price,
          sort_order: idx,
        }));

      if (lineRows.length > 0) {
        const { error: iErr } = await supabase.from('quotation_items').insert(lineRows);
        if (iErr) throw iErr;
      }
    },
    onSuccess: () => {
      setTitle('');
      setOverview('');
      qc.invalidateQueries({ queryKey: ['admin-quotations'] });
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to save quotation'),
  });

  const markSentAndLock = useMutation({
    mutationFn: async ({ quoteId, versionId }: { quoteId: string; versionId: string }) => {
      if (!supabase) return;
      await supabase
        .from('quotation_versions')
        .update({ is_locked: true, sent_at: new Date().toISOString() })
        .eq('id', versionId);
      await supabase.from('quotations').update({ status: 'sent' }).eq('id', quoteId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-quotations'] }),
  });

  const copyProposalLink = (token: string, id: string) => {
    const url = `${window.location.origin}/proposal/${token}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createQuotation.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">SafariOffice-Inspired Proposal Engine</p>
        <h1 className="editorial-heading-md text-forest-950">Quotations & Proposals</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Create Itemized Quotation</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Customer *</Label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
                >
                  <option value="">Select customer...</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name} ({c.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Currency</Label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="TZS">TZS</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Valid Until</Label>
                <Input type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Proposal Title *</Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 9-Day Serengeti & Zanzibar Private Proposal"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Proposal Overview</Label>
              <Textarea
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                placeholder="Personalized welcome message and summary of the itinerary..."
              />
            </div>

            {/* Line Items */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Itemized Pricing</Label>
                <Button type="button" variant="outline" size="sm" onClick={addItem}>
                  <Plus className="h-3.5 w-3.5" />
                  Add Line Item
                </Button>
              </div>
              {items.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <select
                    value={item.item_type}
                    onChange={(e) =>
                      updateItem(idx, {
                        item_type: e.target.value as QuoteLineItem['item_type'],
                      })
                    }
                    className="sm:col-span-3 h-10 border border-ivory-300 bg-ivory-50 px-2.5 text-xs"
                  >
                    <option value="tour_package">Tour Package</option>
                    <option value="accommodation">Accommodation</option>
                    <option value="activity">Activity</option>
                    <option value="transport">Transport / Flights</option>
                    <option value="park_fee">Park / Conservation Fees</option>
                    <option value="optional_extra">Optional Extra</option>
                  </select>
                  <Input
                    className="sm:col-span-4 h-10"
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) => updateItem(idx, { description: e.target.value })}
                  />
                  <Input
                    className="sm:col-span-2 h-10"
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateItem(idx, { quantity: Math.max(1, Number(e.target.value)) })}
                  />
                  <Input
                    className="sm:col-span-2 h-10"
                    type="number"
                    min={0}
                    step="0.01"
                    value={item.unit_price}
                    onChange={(e) => updateItem(idx, { unit_price: Math.max(0, Number(e.target.value)) })}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(idx)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-ivory-300 pt-4">
              <div className="space-y-1.5">
                <Label>Approved Discount ({currency})</Label>
                <Input
                  type="number"
                  min={0}
                  value={discount}
                  onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Deposit %</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={depositPct}
                  onChange={(e) => setDepositPct(Number(e.target.value))}
                />
              </div>
              <div className="bg-ivory-200/70 p-4 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-widecaps text-charcoal-500">
                  Total Proposal Value
                </span>
                <span className="font-serif text-2xl font-semibold text-forest-950">
                  {formatMoney(total, currency)}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Payment Terms</Label>
              <Textarea value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} />
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <Button type="submit" variant="primary" disabled={!isSupabaseConfigured || createQuotation.isPending}>
              Save Quotation Draft (v1)
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Issued & Draft Quotations ({quotations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {quotations.length === 0 ? (
            <p className="text-sm text-charcoal-500">No quotations created yet.</p>
          ) : (
            <div className="divide-y divide-ivory-200">
              {quotations.map((q) => {
                const cust = q.customers as { full_name?: string } | null;
                const versions = (q.quotation_versions as {
                  id: string;
                  version_number: number;
                  currency_code: string;
                  total_amount: number;
                  is_locked: boolean;
                }[]) || [];
                const latest = versions.sort((a, b) => b.version_number - a.version_number)[0];

                return (
                  <div key={q.id} className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-forest-900">
                          {q.reference_code}
                        </span>
                        <Badge variant="gold">v{q.current_version_number}</Badge>
                        <Badge variant="ivory">{q.status}</Badge>
                      </div>
                      <p className="font-medium text-forest-950">{q.title}</p>
                      <p className="text-xs text-charcoal-500">
                        Client: {cust?.full_name || '—'} · Total:{' '}
                        {latest ? formatMoney(latest.total_amount, latest.currency_code) : '—'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {latest && !latest.is_locked && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            markSentAndLock.mutate({ quoteId: q.id, versionId: latest.id })
                          }
                        >
                          Lock & Mark Sent
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyProposalLink(q.public_token, q.id)}
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedId === q.id ? 'Copied!' : 'Share Link'}
                      </Button>
                      <Button asChild variant="subtle" size="sm">
                        <a href={`/proposal/${q.public_token}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Preview / PDF
                          <Printer className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
