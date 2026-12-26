import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Eye,
  Inbox,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface DailyReportRow {
  id: string;
  report_date: string;
  visitors_today: number;
  total_visitors: number;
  inquiries_today: number;
  pending_inquiries: number;
  bookings_today: number;
  pending_bookings: number;
  confirmed_bookings: number;
  new_customers_today: number;
  total_customers: number;
  published_tours: number;
  quotations_today: number;
  db_latency_ms: number;
  summary_text: string;
  updated_at: string;
}

export function AdminReportsPage() {
  const qc = useQueryClient();
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const { data: reports = [], isLoading } = useQuery<DailyReportRow[]>({
    queryKey: ['admin-daily-reports'],
    enabled: Boolean(isSupabaseConfigured && supabase),
    queryFn: async () => {
      if (!supabase) return [];
      const { data, error } = await supabase
        .from('daily_reports')
        .select('*')
        .order('report_date', { ascending: false })
        .limit(30);
      if (error) throw error;
      return (data ?? []) as DailyReportRow[];
    },
  });

  const generateNow = useMutation({
    mutationFn: async () => {
      if (!supabase) throw new Error('Connection unavailable.');
      const { data, error } = await supabase.functions.invoke('daily-site-report', {
        method: 'POST',
      });
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      setErrMsg(null);
      setStatusMsg("Today's live website report has been refreshed and saved.");
      qc.invalidateQueries({ queryKey: ['admin-daily-reports'] });
    },
    onError: (e) => {
      setStatusMsg(null);
      setErrMsg(e instanceof Error ? e.message : 'Could not refresh daily report.');
    },
  });

  const latest = reports[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Automated Daily Summary</p>
          <h1 className="editorial-heading-md text-forest-950">Daily Website Reports</h1>
          <p className="text-sm text-charcoal-500 mt-1">
            Generated automatically every morning at 07:00 AM Tanzania (EAT) time — summarizes visitors,
            inquiries, bookings, and keeps your database active every day.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => generateNow.mutate()}
          disabled={generateNow.isPending}
        >
          <RefreshCw className={`h-4 w-4 ${generateNow.isPending ? 'animate-spin' : ''}`} />
          {generateNow.isPending ? 'Refreshing...' : "Generate Today's Report Now"}
        </Button>
      </div>

      {statusMsg && (
        <div className="flex items-center gap-2 bg-olive-50 border border-olive-200 p-3.5 text-sm text-olive-900">
          <CheckCircle2 className="h-4 w-4 text-olive-700 shrink-0" />
          {statusMsg}
        </div>
      )}
      {errMsg && (
        <div className="bg-red-50 border border-red-200 p-3.5 text-sm text-destructive">{errMsg}</div>
      )}

      {/* Latest Snapshot Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal-500">Visitors (Latest Day)</span>
              <Eye className="h-4 w-4 text-olive-700" />
            </div>
            <CardTitle className="text-3xl font-sans font-bold text-forest-950">
              {latest?.visitors_today ?? 0}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-charcoal-500">
            {latest?.total_visitors ?? 0} total recorded page views
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal-500">Quote Requests</span>
              <Inbox className="h-4 w-4 text-gold-600" />
            </div>
            <CardTitle className="text-3xl font-sans font-bold text-forest-950">
              {latest?.inquiries_today ?? 0}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-charcoal-500">
            {latest?.pending_inquiries ?? 0} new inquiries awaiting reply
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal-500">Bookings</span>
              <CalendarCheck className="h-4 w-4 text-olive-700" />
            </div>
            <CardTitle className="text-3xl font-sans font-bold text-forest-950">
              {latest?.bookings_today ?? 0}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-charcoal-500">
            {latest?.pending_bookings ?? 0} pending · {latest?.confirmed_bookings ?? 0} confirmed
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal-500">System Health</span>
              <Activity className="h-4 w-4 text-emerald-700" />
            </div>
            <div className="pt-1">
              <Badge variant="default" className="bg-emerald-700 text-white">Always-On Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="text-xs text-charcoal-500">
            {latest
              ? `Last check: ${latest.report_date} (${latest.db_latency_ms}ms)`
              : 'Click Generate to run first check'}
          </CardContent>
        </Card>
      </div>

      {/* Latest Executive Summary Banner */}
      {latest && (
        <Card className="border-olive-200 bg-olive-50/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-olive-700" />
              Latest Summary — {latest.report_date}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-charcoal-700">{latest.summary_text}</p>
          </CardContent>
        </Card>
      )}

      {/* Historical Daily Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Users className="h-4 w-4 text-olive-700" />
            Daily Report History (Last 30 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-charcoal-500 py-6">Loading daily reports...</p>
          ) : reports.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-charcoal-500">
                No daily reports recorded yet. Click <strong>Generate Today&apos;s Report Now</strong>{' '}
                to create your first report immediately.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-ivory-300 text-[10px] uppercase tracking-editorial text-charcoal-500">
                    <th className="py-3 pr-4">Date (EAT)</th>
                    <th className="py-3 px-3">Visitors</th>
                    <th className="py-3 px-3">New Inquiries</th>
                    <th className="py-3 px-3">New Bookings</th>
                    <th className="py-3 px-3">New Customers</th>
                    <th className="py-3 px-3">Published Tours</th>
                    <th className="py-3 pl-3">DB Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {reports.map((row) => (
                    <tr key={row.id} className="hover:bg-ivory-100/60">
                      <td className="py-3 pr-4 font-semibold text-charcoal-900 whitespace-nowrap">
                        {row.report_date}
                      </td>
                      <td className="py-3 px-3 font-medium text-charcoal-800">
                        {row.visitors_today}{' '}
                        <span className="text-charcoal-400">({row.total_visitors} total)</span>
                      </td>
                      <td className="py-3 px-3 text-charcoal-800">
                        {row.inquiries_today}{' '}
                        <span className="text-charcoal-400">({row.pending_inquiries} open)</span>
                      </td>
                      <td className="py-3 px-3 text-charcoal-800">
                        {row.bookings_today}{' '}
                        <span className="text-charcoal-400">({row.confirmed_bookings} confirmed)</span>
                      </td>
                      <td className="py-3 px-3 text-charcoal-800">
                        {row.new_customers_today}{' '}
                        <span className="text-charcoal-400">({row.total_customers} total)</span>
                      </td>
                      <td className="py-3 px-3 text-charcoal-800">{row.published_tours}</td>
                      <td className="py-3 pl-3 whitespace-nowrap">
                        <Badge variant="default" className="bg-emerald-700 text-white">Active · {row.db_latency_ms}ms</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
