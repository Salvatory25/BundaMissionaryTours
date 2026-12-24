import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { slugify } from '@/lib/utils';

type ModuleKind =
  | 'activities'
  | 'accommodations'
  | 'pages'
  | 'blog'
  | 'testimonials'
  | 'faqs'
  | 'staff'
  | 'notifications'
  | 'settings'
  | 'seo'
  | 'audit-logs';

const MODULE_META: Record<
  ModuleKind,
  { eyebrow: string; title: string; table: string; description: string }
> = {
  activities: {
    eyebrow: 'Product Library',
    title: 'Activities Management',
    table: 'activities',
    description: 'Reusable excursions and safari activities linked to destinations and itineraries.',
  },
  accommodations: {
    eyebrow: 'Product Library',
    title: 'Accommodation Management',
    table: 'accommodations',
    description: 'Verified safari lodges, tented camps, and Zanzibar beach resorts.',
  },
  pages: {
    eyebrow: 'Publishing',
    title: 'Page Management',
    table: 'pages',
    description: 'Manage editable editorial pages and multilingual translations.',
  },
  blog: {
    eyebrow: 'Publishing',
    title: 'Travel Journal / Blog',
    table: 'articles',
    description: 'Publish travel guides and seasonal Tanzania insights.',
  },
  testimonials: {
    eyebrow: 'Publishing',
    title: 'Testimonials (Approval Workflow)',
    table: 'testimonials',
    description: 'Only genuinely verified and staff-approved testimonials are displayed publicly.',
  },
  faqs: {
    eyebrow: 'Publishing',
    title: 'FAQ Management',
    table: 'faqs',
    description: 'Manage multilingual frequently asked questions.',
  },
  staff: {
    eyebrow: 'Administration',
    title: 'Staff & Role Management',
    table: 'profiles',
    description: 'Manage staff profiles and RBAC roles (Super Admin, Administrator, Tour Manager, Booking Officer, Content Editor).',
  },
  notifications: {
    eyebrow: 'Administration',
    title: 'Notifications',
    table: 'notifications',
    description: 'Real-time operational alerts for new inquiries, bookings, and payment events.',
  },
  settings: {
    eyebrow: 'Administration',
    title: 'Website Settings',
    table: 'site_settings',
    description: 'Official contact info, Zanzibar office address, WhatsApp number, and currencies.',
  },
  seo: {
    eyebrow: 'Administration',
    title: 'SEO Settings',
    table: 'site_settings',
    description: 'Default meta tags, canonical domain, Google Analytics, and Search Console verification.',
  },
  'audit-logs': {
    eyebrow: 'Security & Compliance',
    title: 'Audit Logs',
    table: 'audit_logs',
    description: 'Immutable administrative activity trail across bookings, quotations, and settings.',
  },
};

export function AdminModulePage({ module }: { module: ModuleKind }) {
  const meta = MODULE_META[module];
  const qc = useQueryClient();
  const [primaryText, setPrimaryText] = useState('');
  const [secondaryText, setSecondaryText] = useState('');

  const { data: rows = [] } = useQuery({
    queryKey: ['admin-module', module],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from(meta.table)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      return data ?? [];
    },
  });

  const createRow = useMutation({
    mutationFn: async () => {
      if (!supabase || !primaryText.trim()) return;
      if (module === 'activities' || module === 'accommodations') {
        await supabase.from(meta.table).insert({
          slug: slugify(primaryText),
          name: primaryText.trim(),
          description: secondaryText.trim() || null,
        });
      } else if (module === 'faqs') {
        await supabase.from('faqs').insert({
          question: primaryText.trim(),
          answer: secondaryText.trim() || 'Answer pending.',
          language_code: 'en',
        });
      } else if (module === 'testimonials') {
        await supabase.from('testimonials').insert({
          author_name: primaryText.trim(),
          quote: secondaryText.trim(),
          is_approved: false,
        });
      } else if (module === 'settings' || module === 'seo') {
        await supabase.from('site_settings').upsert(
          {
            key: slugify(primaryText),
            value: { text: secondaryText.trim() },
            is_public: true,
          },
          { onConflict: 'key' }
        );
      }
    },
    onSuccess: () => {
      setPrimaryText('');
      setSecondaryText('');
      qc.invalidateQueries({ queryKey: ['admin-module', module] });
    },
  });

  const toggleFlag = useMutation({
    mutationFn: async ({
      id,
      field,
      nextValue,
    }: {
      id: string;
      field: string;
      nextValue: boolean | string;
    }) => {
      if (!supabase) return;
      await supabase.from(meta.table).update({ [field]: nextValue }).eq('id', id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-module', module] });
      qc.invalidateQueries({ queryKey: ['public-testimonials'] });
      qc.invalidateQueries({ queryKey: ['public-faqs'] });
      qc.invalidateQueries({ queryKey: ['public-articles'] });
    },
  });

  const deleteRow = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase.from(meta.table).delete().eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-module', module] }),
  });

  const canQuickAdd = ['activities', 'accommodations', 'faqs', 'testimonials', 'settings', 'seo'].includes(module);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    createRow.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">{meta.eyebrow}</p>
        <h1 className="editorial-heading-md text-forest-950">{meta.title}</h1>
        <p className="text-sm text-charcoal-500 mt-1">{meta.description}</p>
      </div>

      {canQuickAdd && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label>
                  {module === 'faqs'
                    ? 'Question'
                    : module === 'testimonials'
                      ? 'Verified Guest Name'
                      : module === 'settings' || module === 'seo'
                        ? 'Setting Key'
                        : 'Name'}
                </Label>
                <Input required value={primaryText} onChange={(e) => setPrimaryText(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>
                  {module === 'faqs'
                    ? 'Answer'
                    : module === 'testimonials'
                      ? 'Approved Quote'
                      : 'Details / Value'}
                </Label>
                <Textarea value={secondaryText} onChange={(e) => setSecondaryText(e.target.value)} />
              </div>
              <Button type="submit" variant="primary" disabled={!isSupabaseConfigured || createRow.isPending}>
                <Plus className="h-4 w-4" />
                Save Record
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Records ({rows.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <p className="text-sm text-charcoal-500">
              No records in <code>public.{meta.table}</code> yet.
            </p>
          ) : (
            <div className="divide-y divide-ivory-200 text-sm">
              {rows.map((row: Record<string, unknown>) => (
                <div key={String(row.id)} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-forest-950 truncate">
                      {String(
                        row.name ||
                          row.title ||
                          row.question ||
                          row.author_name ||
                          row.full_name ||
                          row.key ||
                          row.action ||
                          row.slug ||
                          row.id
                      )}
                    </p>
                    <p className="text-xs text-charcoal-500 truncate">
                      {String(
                        row.description ||
                          row.answer ||
                          row.quote ||
                          row.email ||
                          row.body ||
                          row.entity_type ||
                          ''
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {typeof row.status === 'string' && <Badge variant="ivory">{row.status}</Badge>}
                    {typeof row.is_approved === 'boolean' && (
                      <Button
                        variant={row.is_approved ? 'default' as never : 'outline'}
                        size="sm"
                        onClick={() =>
                          toggleFlag.mutate({
                            id: String(row.id),
                            field: 'is_approved',
                            nextValue: !row.is_approved,
                          })
                        }
                      >
                        {row.is_approved ? 'Approved (Live)' : 'Approve'}
                      </Button>
                    )}
                    {typeof row.is_published === 'boolean' && (
                      <Button
                        variant="subtle"
                        size="sm"
                        onClick={() =>
                          toggleFlag.mutate({
                            id: String(row.id),
                            field: 'is_published',
                            nextValue: !row.is_published,
                          })
                        }
                      >
                        {row.is_published ? 'Published' : 'Hidden'}
                      </Button>
                    )}
                    {canQuickAdd && (
                      <Button variant="ghost" size="icon" onClick={() => deleteRow.mutate(String(row.id))}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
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
