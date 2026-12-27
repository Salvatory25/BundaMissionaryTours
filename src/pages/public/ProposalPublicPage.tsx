import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Printer } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatMoney } from '@/lib/currency';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface ProposalPayload {
  reference_code: string;
  title: string;
  status: string;
  current_version_number: number;
  customers?: { full_name?: string; country?: string };
  quotation_versions?: {
    version_number: number;
    currency_code: string;
    subtotal: number;
    discount_amount: number;
    total_amount: number;
    deposit_percentage?: number;
    payment_terms?: string;
    valid_until?: string;
    overview?: string;
    inclusions?: string[];
    exclusions?: string[];
    quotation_items?: {
      item_type: string;
      description: string;
      quantity: number;
      unit_price: number;
      line_total: number;
    }[];
  }[];
}

export function ProposalPublicPage() {
  const { token } = useParams<{ token: string }>();
  const [proposal, setProposal] = useState<ProposalPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured || !supabase || !token) {
        setError('This proposal link is unavailable or has expired. Please contact Bunda Missionary Tours for assistance.');
        setLoading(false);
        return;
      }
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/proposal-access?token=${encodeURIComponent(token)}`;
        const res = await fetch(url, {
          headers: { apikey: import.meta.env.VITE_SUPABASE_ANON_KEY },
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Proposal unavailable');
        setProposal(json.proposal);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load proposal');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-ivory text-sm">Loading travel proposal...</div>;
  }

  if (error || !proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory p-6">
        <div className="max-w-md border border-ivory-300 bg-ivory-50 p-8 text-center space-y-3">
          <BrandLogo />
          <h1 className="font-serif text-2xl text-forest-950 pt-3">Proposal Unavailable</h1>
          <p className="text-sm text-charcoal-600">{error}</p>
        </div>
      </div>
    );
  }

  const version = proposal.quotation_versions?.sort((a, b) => b.version_number - a.version_number)[0];

  return (
    <div className="min-h-screen bg-ivory py-10 px-4 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl bg-ivory-50 border border-ivory-300 shadow-sm print:border-0 print:shadow-none">
        {/* Action Bar (hidden in PDF print) */}
        <div className="flex items-center justify-between px-8 py-4 bg-forest-950 text-ivory print:hidden">
          <span className="text-xs uppercase tracking-editorial text-gold-300">
            Personal Travel Proposal · {proposal.reference_code} (v{proposal.current_version_number})
          </span>
          <Button variant="gold" size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Download / Print PDF
          </Button>
        </div>

        {/* Magazine-Style Branded Cover */}
        <div className="p-8 sm:p-12 border-b border-ivory-300 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <BrandLogo variant="dark" />
            <div className="text-right text-xs text-charcoal-500">
              <p className="font-mono font-semibold text-forest-950">{proposal.reference_code}</p>
              <p>Version {proposal.current_version_number}</p>
              {version?.valid_until && <p>Valid until {version.valid_until}</p>}
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <Badge variant="gold">Prepared Exclusively For</Badge>
            <h1 className="editorial-heading-lg text-forest-950">{proposal.title}</h1>
            <p className="text-sm text-charcoal-600">
              Guest: <strong>{proposal.customers?.full_name || 'Valued Traveler'}</strong>
              {proposal.customers?.country ? ` · ${proposal.customers.country}` : ''}
            </p>
          </div>

          {version?.overview && (
            <p className="text-sm leading-relaxed text-charcoal-700 pt-2">{version.overview}</p>
          )}
        </div>

        {/* Itemized Pricing */}
        {version && (
          <div className="p-8 sm:p-12 space-y-6">
            <h2 className="font-serif text-2xl text-forest-950">Investment Summary</h2>
            <table className="w-full text-sm text-left border-t border-ivory-300">
              <thead className="border-b border-ivory-300 text-xs uppercase tracking-widecaps text-charcoal-500">
                <tr>
                  <th className="py-3 pr-4">Item</th>
                  <th className="py-3 pr-4 text-right">Qty</th>
                  <th className="py-3 pr-4 text-right">Unit Price</th>
                  <th className="py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {(version.quotation_items || []).map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-3 pr-4">{item.description}</td>
                    <td className="py-3 pr-4 text-right">{item.quantity}</td>
                    <td className="py-3 pr-4 text-right">
                      {formatMoney(item.unit_price, version.currency_code)}
                    </td>
                    <td className="py-3 text-right font-medium">
                      {formatMoney(item.line_total, version.currency_code)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="ml-auto max-w-xs space-y-2 text-sm border-t border-ivory-300 pt-4">
              <div className="flex justify-between text-charcoal-600">
                <span>Subtotal</span>
                <span>{formatMoney(version.subtotal, version.currency_code)}</span>
              </div>
              {version.discount_amount > 0 && (
                <div className="flex justify-between text-forest-700">
                  <span>Discount</span>
                  <span>-{formatMoney(version.discount_amount, version.currency_code)}</span>
                </div>
              )}
              <div className="flex justify-between font-serif text-2xl text-forest-950 border-t border-ivory-300 pt-2">
                <span>Total ({version.currency_code})</span>
                <span>{formatMoney(version.total_amount, version.currency_code)}</span>
              </div>
            </div>

            {version.payment_terms && (
              <div className="border-t border-ivory-300 pt-6 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-widecaps text-charcoal-500">
                  Payment Terms & Conditions
                </h3>
                <p className="text-xs leading-relaxed text-charcoal-600">{version.payment_terms}</p>
              </div>
            )}

            <div className="border-t border-ivory-300 pt-6 text-xs text-charcoal-500 flex flex-wrap justify-between gap-2">
              <span>Bunda Missionary Tours · Arusha, Tanzania</span>
              <span>Proposal Reference {proposal.reference_code}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
