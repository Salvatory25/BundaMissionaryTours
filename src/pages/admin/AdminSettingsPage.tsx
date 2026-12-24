import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { usePublicSiteSettings } from '@/hooks/usePublicContent';

export function AdminSettingsPage({ mode = 'general' }: { mode?: 'general' | 'seo' }) {
  const qc = useQueryClient();
  const { data: current } = usePublicSiteSettings();
  const { data: galleryPhotos = [] } = useQuery({
    queryKey: ['admin-settings-photos'],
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
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    contact_email: '',
    whatsapp_number: '',
    office_address: 'Zanzibar, Tanzania',
    legal_entity_name: 'Bunda Missionary Tours',
    hero_headline: 'DISCOVER TANZANIA',
    hero_script_line: 'Experience Africa',
    hero_subheadline: '',
    hero_image_url: '',
    about_story: '',
    instagram_url: '',
    facebook_url: '',
    youtube_url: '',
    seo_default_title: '',
    seo_default_description: '',
    ga_measurement_id: '',
  });

  useEffect(() => {
    if (!current) return;
    setForm({
      contact_email: current.contact_email,
      whatsapp_number: current.whatsapp_number,
      office_address: current.office_address,
      legal_entity_name: current.legal_entity_name,
      hero_headline: current.hero_headline,
      hero_script_line: current.hero_script_line,
      hero_subheadline: current.hero_subheadline,
      hero_image_url: current.hero_image_url,
      about_story: current.about_story,
      instagram_url: current.instagram_url,
      facebook_url: current.facebook_url,
      youtube_url: current.youtube_url,
      seo_default_title: current.seo_default_title,
      seo_default_description: current.seo_default_description,
      ga_measurement_id: current.ga_measurement_id,
    });
  }, [current]);

  const saveSettings = useMutation({
    mutationFn: async () => {
      setSavedMsg(null);
      setErrMsg(null);
      if (!supabase) throw new Error('Supabase is not configured.');

      const payload: { key: string; is_public: boolean; value: Record<string, string> } =
        mode === 'seo'
          ? {
              key: 'seo',
              is_public: true,
              value: {
                seo_default_title: form.seo_default_title,
                seo_default_description: form.seo_default_description,
                ga_measurement_id: form.ga_measurement_id,
              },
            }
          : {
              key: 'general',
              is_public: true,
              value: {
                contact_email: form.contact_email,
                whatsapp_number: form.whatsapp_number,
                office_address: form.office_address,
                legal_entity_name: form.legal_entity_name,
                hero_headline: form.hero_headline,
                hero_script_line: form.hero_script_line,
                hero_subheadline: form.hero_subheadline,
                hero_image_url: form.hero_image_url,
                about_story: form.about_story,
                instagram_url: form.instagram_url,
                facebook_url: form.facebook_url,
                youtube_url: form.youtube_url,
              },
            };

      const { error } = await supabase
        .from('site_settings')
        .upsert(payload, { onConflict: 'key' });
      if (error) throw error;
    },
    onSuccess: () => {
      setSavedMsg('Changes saved and published live to the public website.');
      qc.invalidateQueries({ queryKey: ['public-site-settings'] });
    },
    onError: (e) => setErrMsg(e instanceof Error ? e.message : 'Save failed'),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    saveSettings.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Website &amp; Photos</p>
        <h1 className="editorial-heading-md text-forest-950">
          {mode === 'seo' ? 'Search Settings' : 'Pages, Homepage Hero & Contact Details'}
        </h1>
        <p className="text-sm text-charcoal-500 mt-1">
          Edit your homepage headline, main banner photo, About Us story, phone/WhatsApp number, and office address. Changes appear live on your website immediately.
        </p>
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
        {mode === 'seo' ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Global SEO &amp; Google Analytics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Default Site Title</Label>
                <Input
                  value={form.seo_default_title}
                  onChange={(e) => setForm({ ...form, seo_default_title: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Default Meta Description</Label>
                <Textarea
                  value={form.seo_default_description}
                  onChange={(e) => setForm({ ...form, seo_default_description: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Google Analytics 4 Measurement ID</Label>
                <Input
                  placeholder="G-XXXXXXXXXX"
                  value={form.ga_measurement_id}
                  onChange={(e) => setForm({ ...form, ga_measurement_id: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Business Contact &amp; Identity</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Official Email</Label>
                  <Input
                    type="email"
                    placeholder="info@bundamissionarytours.com"
                    value={form.contact_email}
                    onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>WhatsApp / Phone Number (digits with country code)</Label>
                  <Input
                    placeholder="2557XXXXXXXX"
                    value={form.whatsapp_number}
                    onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Zanzibar Office Address</Label>
                  <Input
                    value={form.office_address}
                    onChange={(e) => setForm({ ...form, office_address: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Legal Entity Name</Label>
                  <Input
                    value={form.legal_entity_name}
                    onChange={(e) => setForm({ ...form, legal_entity_name: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Homepage Hero &amp; Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Hero Main Headline</Label>
                    <Input
                      value={form.hero_headline}
                      onChange={(e) => setForm({ ...form, hero_headline: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Hero Script Line (Underlined)</Label>
                    <Input
                      value={form.hero_script_line}
                      onChange={(e) => setForm({ ...form, hero_script_line: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Hero Supporting Subtitle</Label>
                  <Textarea
                    value={form.hero_subheadline}
                    onChange={(e) => setForm({ ...form, hero_subheadline: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Homepage Main Banner Photo</Label>
                  <select
                    value={form.hero_image_url}
                    onChange={(e) => setForm({ ...form, hero_image_url: e.target.value })}
                    className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
                  >
                    <option value="">Keep current banner photo</option>
                    {galleryPhotos.map((p) => (
                      <option key={p.id} value={p.public_url || ''}>
                        {p.alt_text || p.file_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label>About Us / Company Story Paragraph</Label>
                  <Textarea
                    rows={4}
                    placeholder="Your verified Bunda Missionary Tours story..."
                    value={form.about_story}
                    onChange={(e) => setForm({ ...form, about_story: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Social Media Links</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label>Instagram URL</Label>
                  <Input
                    placeholder="https://instagram.com/..."
                    value={form.instagram_url}
                    onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Facebook URL</Label>
                  <Input
                    placeholder="https://facebook.com/..."
                    value={form.facebook_url}
                    onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>YouTube URL</Label>
                  <Input
                    placeholder="https://youtube.com/..."
                    value={form.youtube_url}
                    onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>
          </>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={!isSupabaseConfigured || saveSettings.isPending}
        >
          <Save className="h-4 w-4" />
          {saveSettings.isPending ? 'Saving...' : 'Save & Publish Live'}
        </Button>
      </form>
    </div>
  );
}
