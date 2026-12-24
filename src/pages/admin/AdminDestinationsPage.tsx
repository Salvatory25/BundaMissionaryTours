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

export function AdminDestinationsPage() {
  const qc = useQueryClient();
  const [name, setName] = useState('');
  const [region, setRegion] = useState('Tanzania');
  const [summary, setSummary] = useState('');

  const { data: destinations = [] } = useQuery({
    queryKey: ['admin-destinations'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('destinations')
        .select('id, slug, country_region, status, destination_translations(language_code, name, summary)')
        .order('sort_order', { ascending: true });
      return data ?? [];
    },
  });

  const createDest = useMutation({
    mutationFn: async () => {
      if (!supabase) throw new Error('Supabase not configured');
      const { data: dest, error } = await supabase
        .from('destinations')
        .insert({ slug: slugify(name), country_region: region, status: 'draft' })
        .select('id')
        .single();
      if (error) throw error;
      await supabase.from('destination_translations').insert({
        destination_id: dest.id,
        language_code: 'en',
        name: name.trim(),
        summary: summary.trim() || null,
        is_complete: Boolean(name.trim() && summary.trim()),
      });
    },
    onSuccess: () => {
      setName('');
      setSummary('');
      qc.invalidateQueries({ queryKey: ['admin-destinations'] });
    },
  });

  const togglePublish = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      if (!supabase) return;
      await supabase
        .from('destinations')
        .update({ status: status === 'published' ? 'draft' : 'published' })
        .eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-destinations'] }),
  });

  const deleteDest = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase.from('destinations').delete().eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-destinations'] }),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createDest.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Product Library</p>
        <h1 className="editorial-heading-md text-forest-950">Destination Management</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Add Destination</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Destination Name (English)</Label>
                <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Serengeti National Park" />
              </div>
              <div className="space-y-1.5">
                <Label>Country / Region</Label>
                <Input value={region} onChange={(e) => setRegion(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Summary</Label>
              <Textarea value={summary} onChange={(e) => setSummary(e.target.value)} />
            </div>
            <Button type="submit" variant="primary" disabled={!isSupabaseConfigured || createDest.isPending}>
              <Plus className="h-4 w-4" />
              Add Destination
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Destinations ({destinations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {destinations.length === 0 ? (
            <p className="text-sm text-charcoal-500">No destinations created yet.</p>
          ) : (
            <div className="divide-y divide-ivory-200">
              {destinations.map((d) => {
                const trs = d.destination_translations as { language_code: string; name: string }[] | null;
                const enName = trs?.find((x) => x.language_code === 'en')?.name || d.slug;
                return (
                  <div key={d.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-forest-950">{enName}</p>
                      <p className="text-xs text-charcoal-500">{d.country_region} · /{d.slug}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={d.status === 'published' ? 'default' : 'ivory'}>{d.status}</Badge>
                      <Button variant="subtle" size="sm" onClick={() => togglePublish.mutate({ id: d.id, status: d.status })}>
                        {d.status === 'published' ? 'Unpublish' : 'Publish'}
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteDest.mutate(d.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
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
