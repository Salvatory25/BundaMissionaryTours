import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

interface DayDraft {
  day_number: number;
  title: string;
  destination_label: string;
  description: string;
  accommodation_label: string;
  meals: string;
  transportation: string;
}

export function AdminItineraryBuilderPage() {
  const [searchParams] = useSearchParams();
  const qc = useQueryClient();
  const [selectedTourId, setSelectedTourId] = useState(searchParams.get('tour') || '');
  const [days, setDays] = useState<DayDraft[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const { data: tours = [] } = useQuery({
    queryKey: ['admin-tours-select'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('tours')
        .select('id, slug, tour_translations(language_code, title)')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const { data: existingDays } = useQuery({
    queryKey: ['admin-itinerary-days', selectedTourId],
    enabled: Boolean(selectedTourId && supabase),
    queryFn: async () => {
      if (!supabase || !selectedTourId) return [];
      const { data } = await supabase
        .from('tour_itinerary_days')
        .select('*')
        .eq('tour_id', selectedTourId)
        .order('day_number', { ascending: true });
      return data ?? [];
    },
  });

  useEffect(() => {
    if (!existingDays) return;
    setDays(
      existingDays.map((d) => ({
        day_number: d.day_number,
        title: d.translations?.en?.title || '',
        destination_label: d.destination_label || '',
        description: d.translations?.en?.description || '',
        accommodation_label: d.accommodation_label || '',
        meals: d.meals || '',
        transportation: d.transportation || '',
      }))
    );
  }, [existingDays]);

  const addDay = () => {
    setDays((prev) => [
      ...prev,
      {
        day_number: prev.length + 1,
        title: '',
        destination_label: '',
        description: '',
        accommodation_label: '',
        meals: 'Breakfast, Lunch, Dinner',
        transportation: '4x4 Safari Vehicle',
      },
    ]);
  };

  const updateDay = (idx: number, patch: Partial<DayDraft>) => {
    setDays((prev) => prev.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  };

  const moveDay = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= days.length) return;
    const copy = [...days];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setDays(copy.map((d, i) => ({ ...d, day_number: i + 1 })));
  };

  const removeDay = (idx: number) => {
    setDays((prev) => prev.filter((_, i) => i !== idx).map((d, i) => ({ ...d, day_number: i + 1 })));
  };

  const saveItinerary = useMutation({
    mutationFn: async () => {
      setValidationError(null);
      setSavedNotice(null);
      if (!supabase || !selectedTourId) throw new Error('Select a tour and connect Supabase first.');

      const incomplete = days.find((d) => !d.title.trim() || !d.description.trim());
      if (incomplete) {
        throw new Error(`Day ${incomplete.day_number} is missing a title or description.`);
      }

      await supabase.from('tour_itinerary_days').delete().eq('tour_id', selectedTourId);

      if (days.length > 0) {
        const rows = days.map((d, idx) => ({
          tour_id: selectedTourId,
          day_number: idx + 1,
          destination_label: d.destination_label || null,
          accommodation_label: d.accommodation_label || null,
          meals: d.meals || null,
          transportation: d.transportation || null,
          translations: {
            en: { title: d.title.trim(), description: d.description.trim() },
          },
        }));
        const { error } = await supabase.from('tour_itinerary_days').insert(rows);
        if (error) throw error;

        // Auto-sync tour duration days/nights
        await supabase
          .from('tours')
          .update({
            duration_days: days.length,
            duration_nights: Math.max(0, days.length - 1),
          })
          .eq('id', selectedTourId);
      }
    },
    onSuccess: () => {
      setSavedNotice(`Saved ${days.length} itinerary day(s) and updated tour duration.`);
      qc.invalidateQueries({ queryKey: ['admin-itinerary-days', selectedTourId] });
      qc.invalidateQueries({ queryKey: ['admin-tours'] });
    },
    onError: (err) => setValidationError(err instanceof Error ? err.message : 'Save failed'),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Product Library</p>
          <h1 className="editorial-heading-md text-forest-950">Itinerary Builder</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={addDay}>
            <Plus className="h-4 w-4" />
            Add Day
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={!isSupabaseConfigured || !selectedTourId || saveItinerary.isPending}
            onClick={() => saveItinerary.mutate()}
          >
            <Save className="h-4 w-4" />
            Save Itinerary ({days.length} Days / {Math.max(0, days.length - 1)} Nights)
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="max-w-md space-y-1.5">
            <Label>Select Tour</Label>
            <select
              value={selectedTourId}
              onChange={(e) => setSelectedTourId(e.target.value)}
              className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
            >
              <option value="">Choose a tour package...</option>
              {tours.map((t) => {
                const trs = t.tour_translations as { language_code: string; title: string }[] | null;
                const title = trs?.find((x) => x.language_code === 'en')?.title || t.slug;
                return (
                  <option key={t.id} value={t.id}>
                    {title}
                  </option>
                );
              })}
            </select>
          </div>
        </CardContent>
      </Card>

      {validationError && (
        <div className="bg-red-50 border border-red-200 p-3.5 text-sm text-destructive">
          {validationError}
        </div>
      )}
      {savedNotice && (
        <div className="bg-forest-50 border border-forest-200 p-3.5 text-sm text-forest-900">
          {savedNotice}
        </div>
      )}

      <div className="space-y-4">
        {days.map((day, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-lg">Day {idx + 1}</CardTitle>
              <div className="flex items-center gap-1">
                <Button type="button" variant="ghost" size="icon" onClick={() => moveDay(idx, -1)} disabled={idx === 0}>
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => moveDay(idx, 1)} disabled={idx === days.length - 1}>
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => removeDay(idx)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Day Title *</Label>
                  <Input
                    value={day.title}
                    onChange={(e) => updateDay(idx, { title: e.target.value })}
                    placeholder="e.g. Serengeti Game Drive"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Destination</Label>
                  <Input
                    value={day.destination_label}
                    onChange={(e) => updateDay(idx, { destination_label: e.target.value })}
                    placeholder="e.g. Central Serengeti"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Day Description *</Label>
                <Textarea
                  value={day.description}
                  onChange={(e) => updateDay(idx, { description: e.target.value })}
                  placeholder="Describe the day's pacing, highlights, and transitions..."
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>Accommodation</Label>
                  <Input
                    value={day.accommodation_label}
                    onChange={(e) => updateDay(idx, { accommodation_label: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Meals</Label>
                  <Input
                    value={day.meals}
                    onChange={(e) => updateDay(idx, { meals: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Transportation</Label>
                  <Input
                    value={day.transportation}
                    onChange={(e) => updateDay(idx, { transportation: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {days.length === 0 && (
          <p className="text-sm text-charcoal-500">
            Click <strong>Add Day</strong> to build a multi-day itinerary.
          </p>
        )}
      </div>
    </div>
  );
}
