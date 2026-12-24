import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, CircleDashed, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '@/lib/i18n';

export function AdminTranslationsPage() {
  const qc = useQueryClient();
  const [selectedTourId, setSelectedTourId] = useState('');
  const [lang, setLang] = useState<SupportedLanguage>('fr');
  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');

  const { data: tours = [] } = useQuery({
    queryKey: ['admin-tour-translations-matrix'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('tours')
        .select('id, slug, tour_translations(language_code, title, short_description, full_description, is_complete)')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const saveTranslation = useMutation({
    mutationFn: async () => {
      if (!supabase || !selectedTourId) throw new Error('Select a tour first.');
      const { error } = await supabase.from('tour_translations').upsert(
        {
          tour_id: selectedTourId,
          language_code: lang,
          title: title.trim(),
          short_description: shortDesc.trim() || null,
          full_description: fullDesc.trim() || null,
          is_complete: Boolean(title.trim() && shortDesc.trim()),
        },
        { onConflict: 'tour_id,language_code' }
      );
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-tour-translations-matrix'] });
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Multilingual System (EN · FR · DE)</p>
        <h1 className="editorial-heading-md text-forest-950">Translation Management</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Tour Translation Completion Status</CardTitle>
        </CardHeader>
        <CardContent>
          {tours.length === 0 ? (
            <p className="text-sm text-charcoal-500">
              Create tours in Tour Management to track EN / FR / DE translation completeness.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-ivory-300 text-xs uppercase tracking-widecaps text-charcoal-500">
                  <tr>
                    <th className="py-3 pr-4">Tour</th>
                    {SUPPORTED_LANGUAGES.map((code) => (
                      <th key={code} className="py-3 pr-4 uppercase">
                        {code}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {tours.map((t) => {
                    const trs = (t.tour_translations as {
                      language_code: string;
                      title: string;
                      short_description: string | null;
                      full_description: string | null;
                      is_complete: boolean;
                    }[]) || [];
                    return (
                      <tr key={t.id}>
                        <td className="py-3 pr-4 font-medium text-forest-950">{t.slug}</td>
                        {SUPPORTED_LANGUAGES.map((code) => {
                          const match = trs.find((x) => x.language_code === code);
                          return (
                            <td key={code} className="py-3 pr-4">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedTourId(t.id);
                                  setLang(code);
                                  setTitle(match?.title || '');
                                  setShortDesc(match?.short_description || '');
                                  setFullDesc(match?.full_description || '');
                                }}
                                className="inline-flex items-center gap-1.5 text-xs hover:underline"
                              >
                                {match?.is_complete ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4 text-forest-700" />
                                    <Badge variant="default">Complete</Badge>
                                  </>
                                ) : (
                                  <>
                                    <CircleDashed className="h-4 w-4 text-gold-600" />
                                    <Badge variant="ivory">Missing</Badge>
                                  </>
                                )}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedTourId && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              Edit Translation ({lang.toUpperCase()})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Translated Title ({lang.toUpperCase()})</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Short Description ({lang.toUpperCase()})</Label>
              <Textarea value={shortDesc} onChange={(e) => setShortDesc(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Full Description ({lang.toUpperCase()})</Label>
              <Textarea value={fullDesc} onChange={(e) => setFullDesc(e.target.value)} />
            </div>
            <Button
              variant="primary"
              disabled={!isSupabaseConfigured || saveTranslation.isPending}
              onClick={() => saveTranslation.mutate()}
            >
              <Save className="h-4 w-4" />
              Save {lang.toUpperCase()} Translation
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
