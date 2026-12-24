import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ListOrdered, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { slugify } from '@/lib/utils';
import { formatMoney } from '@/lib/currency';

interface TourRow {
  id: string;
  slug: string;
  category_id: string | null;
  cover_image_id: string | null;
  duration_days: number;
  duration_nights: number;
  starting_location: string | null;
  price: number | null;
  currency_code: string;
  pricing_basis: string;
  is_featured: boolean;
  status: string;
  media?: { public_url?: string } | null;
  tour_translations: { language_code: string; title: string; short_description: string | null }[];
}

export function AdminToursPage() {
  const qc = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [coverImageId, setCoverImageId] = useState('');
  const [days, setDays] = useState(5);
  const [nights, setNights] = useState(4);
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [pricingBasis, setPricingBasis] = useState('custom_quote');
  const [startingLocation, setStartingLocation] = useState('Zanzibar');
  const [shortDesc, setShortDesc] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ['admin-tour-categories'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('tour_categories')
        .select('id, name')
        .order('sort_order', { ascending: true });
      return data ?? [];
    },
  });

  const { data: photos = [] } = useQuery({
    queryKey: ['admin-media-picker'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('media')
        .select('id, alt_text, file_name, public_url')
        .eq('media_type', 'image')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const { data: tours = [], isLoading } = useQuery<TourRow[]>({
    queryKey: ['admin-tours'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data, error: err } = await supabase
        .from('tours')
        .select(
          'id, slug, category_id, cover_image_id, duration_days, duration_nights, starting_location, price, currency_code, pricing_basis, is_featured, status, media:cover_image_id(public_url), tour_translations(language_code, title, short_description)'
        )
        .order('created_at', { ascending: false });
      if (err) throw err;
      return (data as TourRow[]) ?? [];
    },
  });

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategoryId('');
    setCoverImageId('');
    setDays(5);
    setNights(4);
    setPrice('');
    setCurrency('USD');
    setPricingBasis('custom_quote');
    setStartingLocation('Zanzibar');
    setShortDesc('');
    setError(null);
  };

  const startEdit = (t: TourRow) => {
    const en = t.tour_translations?.find((tr) => tr.language_code === 'en');
    setEditingId(t.id);
    setTitle(en?.title || t.slug);
    setCategoryId(t.category_id || '');
    setCoverImageId(t.cover_image_id || '');
    setDays(t.duration_days);
    setNights(t.duration_nights);
    setPrice(t.price !== null ? String(t.price) : '');
    setCurrency(t.currency_code || 'USD');
    setPricingBasis(t.pricing_basis || 'custom_quote');
    setStartingLocation(t.starting_location || 'Zanzibar');
    setShortDesc(en?.short_description || '');
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveTour = useMutation({
    mutationFn: async () => {
      if (!supabase) throw new Error('Connection unavailable.');
      if (!title.trim()) throw new Error('Tour title is required.');

      const numericPrice = price.trim() === '' ? null : Number(price);

      if (editingId) {
        const { error: uErr } = await supabase
          .from('tours')
          .update({
            category_id: categoryId || null,
            cover_image_id: coverImageId || null,
            duration_days: days,
            duration_nights: nights,
            starting_location: startingLocation,
            price: numericPrice,
            currency_code: currency,
            pricing_basis: pricingBasis,
          })
          .eq('id', editingId);
        if (uErr) throw uErr;

        const { error: trErr } = await supabase.from('tour_translations').upsert(
          {
            tour_id: editingId,
            language_code: 'en',
            title: title.trim(),
            short_description: shortDesc.trim() || null,
            is_complete: Boolean(title.trim() && shortDesc.trim()),
          },
          { onConflict: 'tour_id,language_code' }
        );
        if (trErr) throw trErr;
      } else {
        const slug = slugify(title);
        const { data: tour, error: tourErr } = await supabase
          .from('tours')
          .insert({
            slug,
            category_id: categoryId || null,
            cover_image_id: coverImageId || null,
            duration_days: days,
            duration_nights: nights,
            starting_location: startingLocation,
            price: numericPrice,
            currency_code: currency,
            pricing_basis: pricingBasis,
            status: 'published',
          })
          .select('id')
          .single();
        if (tourErr) throw tourErr;

        const { error: trErr } = await supabase.from('tour_translations').insert({
          tour_id: tour.id,
          language_code: 'en',
          title: title.trim(),
          short_description: shortDesc.trim() || null,
          is_complete: Boolean(title.trim() && shortDesc.trim()),
        });
        if (trErr) throw trErr;
      }
    },
    onSuccess: () => {
      resetForm();
      qc.invalidateQueries({ queryKey: ['admin-tours'] });
      qc.invalidateQueries({ queryKey: ['public-tours'] });
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to save tour'),
  });

  const toggleStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      if (!supabase) return;
      const next = status === 'published' ? 'draft' : 'published';
      const { error: err } = await supabase.from('tours').update({ status: next }).eq('id', id);
      if (err) throw err;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-tours'] });
      qc.invalidateQueries({ queryKey: ['public-tours'] });
    },
  });

  const deleteTour = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      const { error: err } = await supabase.from('tours').delete().eq('id', id);
      if (err) throw err;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-tours'] });
      qc.invalidateQueries({ queryKey: ['public-tours'] });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    saveTour.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Tours &amp; Places</p>
        <h1 className="editorial-heading-md text-forest-950">Tours &amp; Packages</h1>
        <p className="text-sm text-charcoal-500 mt-1">
          Add new tour packages, edit existing details or cover photos, hide/show on the website, or delete tours.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-xl">
            {editingId ? 'Edit Tour Package' : 'Add New Tour Package'}
          </CardTitle>
          {editingId && (
            <Button variant="ghost" size="sm" onClick={resetForm}>
              <X className="h-4 w-4" /> Cancel Edit
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Tour Name</Label>
                <Input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 7-Day Serengeti & Zanzibar Safari"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
                >
                  <option value="">Choose category...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Cover Photo (from Photos &amp; Gallery)</Label>
                <select
                  value={coverImageId}
                  onChange={(e) => setCoverImageId(e.target.value)}
                  className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
                >
                  <option value="">Default photo</option>
                  {photos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.alt_text || p.file_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="space-y-1.5">
                <Label>Days</Label>
                <Input type="number" min={1} value={days} onChange={(e) => setDays(Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label>Nights</Label>
                <Input type="number" min={0} value={nights} onChange={(e) => setNights(Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label>Start Point</Label>
                <Input value={startingLocation} onChange={(e) => setStartingLocation(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Price (Optional)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Custom quote"
                />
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
            </div>

            <div className="space-y-1.5">
              <Label>Short Description</Label>
              <Textarea
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                placeholder="Describe this experience for travelers..."
              />
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <Button type="submit" variant="primary" disabled={!isSupabaseConfigured || saveTour.isPending}>
              <Plus className="h-4 w-4" />
              {saveTour.isPending
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Add & Publish Tour'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Your Tours ({tours.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-charcoal-500">Loading tours...</p>
          ) : tours.length === 0 ? (
            <p className="text-sm text-charcoal-500">
              No custom tours added yet. Add your first tour above to replace the website’s starter sample tours.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-ivory-300 text-xs uppercase tracking-widecaps text-charcoal-500">
                  <tr>
                    <th className="py-3 pr-4">Tour</th>
                    <th className="py-3 pr-4">Duration</th>
                    <th className="py-3 pr-4">Price</th>
                    <th className="py-3 pr-4">Visibility</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {tours.map((t) => {
                    const en = t.tour_translations?.find((tr) => tr.language_code === 'en');
                    return (
                      <tr key={t.id}>
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-3">
                            {t.media?.public_url && (
                              <img
                                src={t.media.public_url}
                                alt={en?.title || t.slug}
                                className="h-10 w-14 object-cover shrink-0 border border-ivory-300"
                              />
                            )}
                            <div>
                              <p className="font-medium text-forest-950">{en?.title || t.slug}</p>
                              <p className="text-xs text-charcoal-400">{t.starting_location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 pr-4">
                          {t.duration_days} Days / {t.duration_nights} Nights
                        </td>
                        <td className="py-3.5 pr-4">
                          {formatMoney(t.price, t.currency_code) || 'Custom Quote'}
                        </td>
                        <td className="py-3.5 pr-4">
                          <Badge variant={t.status === 'published' ? 'default' : 'ivory'}>
                            {t.status === 'published' ? 'Live' : 'Hidden'}
                          </Badge>
                        </td>
                        <td className="py-3.5 text-right space-x-1.5 whitespace-nowrap">
                          <Button variant="ghost" size="icon" title="Edit tour" onClick={() => startEdit(t)}>
                            <Pencil className="h-4 w-4 text-charcoal-700" />
                          </Button>
                          <Button asChild variant="outline" size="sm">
                            <Link to={`/matata/itineraries?tour=${t.id}`}>
                              <ListOrdered className="h-3.5 w-3.5" />
                              Days
                            </Link>
                          </Button>
                          <Button
                            variant="subtle"
                            size="sm"
                            onClick={() => toggleStatus.mutate({ id: t.id, status: t.status })}
                          >
                            {t.status === 'published' ? 'Hide' : 'Show Live'}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            title="Delete tour"
                            onClick={() => deleteTour.mutate(t.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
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
