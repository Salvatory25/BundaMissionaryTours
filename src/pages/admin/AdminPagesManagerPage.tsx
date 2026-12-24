import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Save,
  Upload,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { EDITABLE_PAGES, getPageDefaults, type EditablePageDef } from '@/lib/pageDefinitions';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export function AdminPagesManagerPage() {
  const qc = useQueryClient();
  const [selectedPage, setSelectedPage] = useState<EditablePageDef | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [pickerFieldKey, setPickerFieldKey] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const { data: savedRow } = useQuery({
    queryKey: ['admin-page-content', selectedPage?.id],
    enabled: Boolean(selectedPage && supabase),
    queryFn: async () => {
      if (!supabase || !selectedPage) return null;
      const { data } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', `page_${selectedPage.id}`)
        .maybeSingle();
      return (data?.value as Record<string, string>) || null;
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

  useEffect(() => {
    if (!selectedPage) return;
    setSavedMsg(null);
    setErrMsg(null);
    const defaults = getPageDefaults(selectedPage.id);
    setValues({ ...defaults, ...(savedRow || {}) });
  }, [selectedPage, savedRow]);

  const savePage = useMutation({
    mutationFn: async () => {
      if (!supabase || !selectedPage) throw new Error('Connection unavailable.');
      const { error } = await supabase.from('site_settings').upsert(
        {
          key: `page_${selectedPage.id}`,
          is_public: true,
          value: values,
        },
        { onConflict: 'key' }
      );
      if (error) throw error;
    },
    onSuccess: () => {
      setSavedMsg(`"${selectedPage?.name}" updated live on your website!`);
      qc.invalidateQueries({ queryKey: ['admin-page-content', selectedPage?.id] });
      qc.invalidateQueries({ queryKey: ['public-page-content', selectedPage?.id] });
    },
    onError: (e) => setErrMsg(e instanceof Error ? e.message : 'Save failed'),
  });

  const quickUploadPhoto = useMutation({
    mutationFn: async (file: File) => {
      if (!supabase) throw new Error('Connection unavailable.');
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const storagePath = `pages/${safeName}`;
      const { error: upErr } = await supabase.storage
        .from('public-media')
        .upload(storagePath, file, { contentType: file.type, upsert: false });
      if (upErr) throw upErr;

      const { data: urlData } = supabase.storage.from('public-media').getPublicUrl(storagePath);

      await supabase.from('media').insert({
        storage_bucket: 'public-media',
        storage_path: storagePath,
        public_url: urlData.publicUrl,
        file_name: file.name,
        mime_type: file.type,
        file_size_bytes: file.size,
        media_type: 'image',
        category: 'safari',
        alt_text: file.name.replace(/\.[^/.]+$/, ''),
        is_original_client_asset: true,
      });

      return urlData.publicUrl;
    },
    onSuccess: (url) => {
      if (pickerFieldKey) {
        setValues((prev) => ({ ...prev, [pickerFieldKey]: url }));
        setPickerFieldKey(null);
      }
      qc.invalidateQueries({ queryKey: ['admin-media-picker'] });
      qc.invalidateQueries({ queryKey: ['admin-media'] });
      qc.invalidateQueries({ queryKey: ['public-media'] });
    },
  });

  const handleQuickUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) quickUploadPhoto.mutate(file);
    e.target.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    savePage.mutate();
  };

  // Page Selection Grid
  if (!selectedPage) {
    return (
      <div className="space-y-8">
        <div>
          <p className="eyebrow">Website &amp; Photos</p>
          <h1 className="editorial-heading-md text-forest-950">Website Pages Editor</h1>
          <p className="text-sm text-charcoal-500 mt-1">
            Click any page below to edit its headlines, paragraphs, and photos directly — no technical skills needed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EDITABLE_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => setSelectedPage(page)}
              className="group text-left border border-ivory-300 bg-white p-6 hover:border-olive-700 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center bg-olive-50 text-olive-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-editorial text-gold-600">
                    {page.sections.length} {page.sections.length === 1 ? 'Section' : 'Sections'}
                  </span>
                </div>
                <h2 className="font-sans text-lg font-bold text-charcoal-900 group-hover:text-olive-700 pt-1">
                  {page.name}
                </h2>
                <p className="text-xs leading-relaxed text-charcoal-500">{page.summary}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-widecaps text-olive-700">
                Edit Page Content &amp; Photos →
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Visual Section-by-Section Page Editor
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedPage(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-olive-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Pages
          </button>
          <h1 className="editorial-heading-md text-forest-950">Editing: {selectedPage.name}</h1>
        </div>

        <Button asChild variant="outline" size="sm">
          <a href={selectedPage.publicPath} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Page
          </a>
        </Button>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 bg-olive-50 border border-olive-200 p-3.5 text-sm text-olive-900">
          <CheckCircle2 className="h-4 w-4 text-olive-700" />
          {savedMsg}
        </div>
      )}
      {errMsg && (
        <div className="bg-red-50 border border-red-200 p-3.5 text-sm text-destructive">{errMsg}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {selectedPage.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-xl">{section.title}</CardTitle>
              {section.description && (
                <p className="text-xs text-charcoal-500">{section.description}</p>
              )}
            </CardHeader>
            <CardContent className="space-y-5">
              {section.fields.map((field) => {
                const val = values[field.key] ?? field.defaultValue;

                if (field.type === 'image') {
                  return (
                    <div key={field.key} className="space-y-2">
                      <Label>{field.label}</Label>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-ivory-300 bg-ivory-100/50 p-4">
                        <div className="h-28 w-44 shrink-0 overflow-hidden bg-espresso-900 border border-ivory-300">
                          {val ? (
                            <img src={val} alt={field.label} className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full flex items-center justify-center text-xs text-ivory-300">
                              No photo
                            </div>
                          )}
                        </div>
                        <div className="space-y-2.5 flex-1">
                          <p className="text-xs text-charcoal-500">
                            Choose a replacement photo from your gallery or upload a brand-new picture from your computer.
                          </p>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setPickerFieldKey(field.key)}
                          >
                            <ImageIcon className="h-3.5 w-3.5" />
                            Change Photo
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (field.type === 'textarea') {
                  return (
                    <div key={field.key} className="space-y-1.5">
                      <Label>{field.label}</Label>
                      <Textarea
                        rows={4}
                        value={val}
                        onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      />
                    </div>
                  );
                }

                return (
                  <div key={field.key} className="space-y-1.5">
                    <Label>{field.label}</Label>
                    <Input
                      value={val}
                      onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}

        <div className="sticky bottom-4 bg-white/95 backdrop-blur-md border border-ivory-300 p-4 shadow-lg flex items-center justify-between gap-4">
          <p className="text-xs text-charcoal-500">
            Changes publish immediately to <strong>{selectedPage.name}</strong>.
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!isSupabaseConfigured || savePage.isPending}
          >
            <Save className="h-4 w-4" />
            {savePage.isPending ? 'Saving...' : 'Save Changes to Live Website'}
          </Button>
        </div>
      </form>

      {/* Visual Photo Picker Modal */}
      <Dialog open={Boolean(pickerFieldKey)} onOpenChange={(o) => !o && setPickerFieldKey(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Choose or Upload a Photo</DialogTitle>
          </DialogHeader>

          <div className="space-y-5">
            <label className="inline-flex items-center gap-2 bg-olive-700 text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-widecaps cursor-pointer hover:bg-olive-800">
              <Upload className="h-4 w-4" />
              {quickUploadPhoto.isPending ? 'Uploading...' : 'Upload New Photo from Computer'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleQuickUpload}
                className="hidden"
              />
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto pr-1">
              {photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    if (pickerFieldKey && photo.public_url) {
                      setValues((prev) => ({ ...prev, [pickerFieldKey]: photo.public_url }));
                    }
                    setPickerFieldKey(null);
                  }}
                  className="group border border-ivory-300 bg-white overflow-hidden text-left hover:border-olive-700 focus:outline-none"
                >
                  <div className="aspect-[16/10] bg-espresso-900 overflow-hidden">
                    {photo.public_url && (
                      <img
                        src={photo.public_url}
                        alt={photo.alt_text || photo.file_name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>
                  <p className="p-2 text-[11px] font-medium text-charcoal-800 truncate">
                    {photo.alt_text || photo.file_name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
