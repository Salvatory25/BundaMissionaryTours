import { useState, type ChangeEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Pencil, RefreshCw, Sparkles, Trash2, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const MAX_BYTES = 15 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4'];

export function AdminMediaPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState('safari');
  const [isOriginal, setIsOriginal] = useState(true);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCaption, setEditCaption] = useState('');
  const [editCategory, setEditCategory] = useState('safari');
  const [replacingId, setReplacingId] = useState<string | null>(null);

  const { data: media = [] } = useQuery({
    queryKey: ['admin-media'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const uploadFiles = useMutation({
    mutationFn: async (files: FileList) => {
      setUploadError(null);
      setNotice(null);
      if (!supabase) throw new Error('Connection unavailable.');

      for (const file of Array.from(files)) {
        if (!ALLOWED_TYPES.includes(file.type)) {
          throw new Error(`Unsupported file type: ${file.type}`);
        }
        if (file.size > MAX_BYTES) {
          throw new Error(`${file.name} exceeds the 15 MB limit.`);
        }

        const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const storagePath = `${category}/${safeName}`;

        const { error: upErr } = await supabase.storage
          .from('public-media')
          .upload(storagePath, file, { contentType: file.type, upsert: false });
        if (upErr) throw upErr;

        const { data: urlData } = supabase.storage
          .from('public-media')
          .getPublicUrl(storagePath);

        const { error: dbErr } = await supabase.from('media').insert({
          storage_bucket: 'public-media',
          storage_path: storagePath,
          public_url: urlData.publicUrl,
          file_name: file.name,
          mime_type: file.type,
          file_size_bytes: file.size,
          media_type: file.type.startsWith('video/') ? 'video' : 'image',
          category,
          alt_text: altText.trim() || file.name.replace(/\.[^/.]+$/, ''),
          is_original_client_asset: isOriginal,
        });
        if (dbErr) throw dbErr;
      }
    },
    onSuccess: () => {
      setAltText('');
      setNotice('Photo uploaded and added to your website gallery.');
      qc.invalidateQueries({ queryKey: ['admin-media'] });
      qc.invalidateQueries({ queryKey: ['public-media'] });
    },
    onError: (err) => setUploadError(err instanceof Error ? err.message : 'Upload failed'),
  });

  const updateMedia = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      const { error } = await supabase
        .from('media')
        .update({ alt_text: editCaption.trim(), category: editCategory })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      setEditingId(null);
      setNotice('Photo details updated.');
      qc.invalidateQueries({ queryKey: ['admin-media'] });
      qc.invalidateQueries({ queryKey: ['public-media'] });
    },
  });

  const replaceMediaFile = useMutation({
    mutationFn: async ({
      id,
      oldStoragePath,
      itemCategory,
      file,
    }: {
      id: string;
      oldStoragePath: string;
      itemCategory: string;
      file: File;
    }) => {
      setUploadError(null);
      setNotice(null);
      if (!supabase) throw new Error('Connection unavailable.');
      if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error(`Unsupported file type: ${file.type}`);
      }
      if (file.size > MAX_BYTES) {
        throw new Error(`${file.name} exceeds the 15 MB limit.`);
      }
      setReplacingId(id);
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const newStoragePath = `${itemCategory || 'safari'}/${safeName}`;

      const { error: upErr } = await supabase.storage
        .from('public-media')
        .upload(newStoragePath, file, { contentType: file.type, upsert: false });
      if (upErr) throw upErr;

      const { data: urlData } = supabase.storage
        .from('public-media')
        .getPublicUrl(newStoragePath);

      const { error: dbErr } = await supabase
        .from('media')
        .update({
          storage_path: newStoragePath,
          public_url: urlData.publicUrl,
          file_name: file.name,
          mime_type: file.type,
          file_size_bytes: file.size,
          is_original_client_asset: true,
        })
        .eq('id', id);
      if (dbErr) throw dbErr;

      if (oldStoragePath && !oldStoragePath.startsWith('external/')) {
        await supabase.storage.from('public-media').remove([oldStoragePath]);
      }
    },
    onSuccess: () => {
      setReplacingId(null);
      setNotice('Photo replaced everywhere it is used across your website!');
      qc.invalidateQueries({ queryKey: ['admin-media'] });
      qc.invalidateQueries({ queryKey: ['admin-media-picker'] });
      qc.invalidateQueries({ queryKey: ['public-media'] });
      qc.invalidateQueries({ queryKey: ['public-tours'] });
      qc.invalidateQueries({ queryKey: ['public-destinations'] });
    },
    onError: (err) => {
      setReplacingId(null);
      setUploadError(err instanceof Error ? err.message : 'Replace failed');
    },
  });

  const setAsHero = useMutation({
    mutationFn: async (imageUrl: string) => {
      if (!supabase) return;
      const { data: existing } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'general')
        .maybeSingle();
      const prev = (existing?.value as Record<string, unknown>) || {};
      const { error } = await supabase.from('site_settings').upsert(
        {
          key: 'general',
          is_public: true,
          value: { ...prev, hero_image_url: imageUrl },
        },
        { onConflict: 'key' }
      );
      if (error) throw error;
    },
    onSuccess: () => {
      setNotice('Homepage main hero banner photo updated!');
      qc.invalidateQueries({ queryKey: ['public-site-settings'] });
    },
  });

  const deleteMedia = useMutation({
    mutationFn: async ({ id, storagePath }: { id: string; storagePath: string }) => {
      if (!supabase) return;
      if (!storagePath.startsWith('starter/') && !storagePath.startsWith('brand/')) {
        await supabase.storage.from('public-media').remove([storagePath]);
      }
      await supabase.from('media').delete().eq('id', id);
    },
    onSuccess: () => {
      setNotice('Photo removed from gallery.');
      qc.invalidateQueries({ queryKey: ['admin-media'] });
      qc.invalidateQueries({ queryKey: ['public-media'] });
    },
  });

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadFiles.mutate(e.target.files);
      e.target.value = '';
    }
  };

  const filtered = media.filter((item) =>
    `${item.file_name} ${item.alt_text} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Website &amp; Photos</p>
        <h1 className="editorial-heading-md text-forest-950">Photos &amp; Gallery</h1>
        <p className="text-sm text-charcoal-500 mt-1">
          View all photos currently on your website, upload new pictures, edit captions, set your
          homepage banner photo, or delete photos you no longer want.
        </p>
      </div>

      {notice && (
        <div className="bg-olive-50 border border-olive-200 p-3.5 text-sm text-olive-900">
          {notice}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Add New Photos or Video</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label>Photo Section / Category</Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3 text-sm"
              >
                <option value="safari">Wildlife Safaris</option>
                <option value="zanzibar">Zanzibar</option>
                <option value="kilimanjaro">Kilimanjaro</option>
                <option value="cultural">Cultural</option>
                <option value="accommodations">Lodges &amp; Hotels</option>
                <option value="brand">Logo &amp; Brand</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Photo Caption / Title</Label>
              <Input
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="e.g. Sunset Dhow Cruise in Zanzibar"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs text-charcoal-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isOriginal}
                  onChange={(e) => setIsOriginal(e.target.checked)}
                />
                Our own Bunda Missionary Tours photo
              </label>
            </div>
          </div>

          {uploadError && <p className="text-xs text-destructive">{uploadError}</p>}

          <label className="inline-flex items-center gap-2 bg-olive-700 text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-widecaps cursor-pointer hover:bg-olive-800 transition-colors">
            <Upload className="h-4 w-4" />
            {uploadFiles.isPending ? 'Uploading...' : 'Choose Photos from Computer (Up to 15 MB)'}
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/avif,video/mp4"
              onChange={handleFileSelect}
              disabled={!isSupabaseConfigured || uploadFiles.isPending}
              className="hidden"
            />
          </label>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-sans text-sm font-bold uppercase tracking-widecaps text-charcoal-700">
            All Website Photos ({filtered.length})
          </h2>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search photos..."
            className="max-w-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div key={item.id} className="border border-ivory-300 bg-white overflow-hidden flex flex-col">
                <div className="aspect-[16/10] bg-espresso-900 overflow-hidden">
                  {item.media_type === 'image' && item.public_url ? (
                    <img
                      src={item.public_url}
                      alt={item.alt_text}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-ivory-300">
                      {item.mime_type}
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col">
                  {isEditing ? (
                    <div className="space-y-2">
                      <Input
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        placeholder="Photo title"
                        className="h-9 text-xs"
                      />
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="flex h-9 w-full border border-ivory-300 bg-ivory-50 px-2 text-xs"
                      >
                        <option value="safari">Wildlife Safaris</option>
                        <option value="zanzibar">Zanzibar</option>
                        <option value="kilimanjaro">Kilimanjaro</option>
                        <option value="cultural">Cultural</option>
                        <option value="accommodations">Lodges &amp; Hotels</option>
                        <option value="brand">Logo &amp; Brand</option>
                      </select>
                      <div className="flex gap-2">
                        <Button size="sm" variant="primary" onClick={() => updateMedia.mutate(item.id)}>
                          <Check className="h-3.5 w-3.5" /> Save
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                          <X className="h-3.5 w-3.5" /> Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={item.is_original_client_asset ? 'default' : 'ivory'}>
                          {item.category || 'Photo'}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            title="Edit caption"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditCaption(item.alt_text || '');
                              setEditCategory(item.category || 'safari');
                            }}
                          >
                            <Pencil className="h-3.5 w-3.5 text-charcoal-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            title="Delete photo"
                            onClick={() =>
                              deleteMedia.mutate({ id: item.id, storagePath: item.storage_path })
                            }
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-charcoal-900 line-clamp-1">
                        {item.alt_text || item.file_name}
                      </p>
                      {item.public_url && item.category !== 'brand' && (
                        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                          <label className="inline-flex items-center justify-center gap-1.5 border border-ivory-300 bg-white hover:bg-ivory-100 px-2.5 py-2 text-[11px] font-semibold text-charcoal-800 cursor-pointer transition-colors">
                            <RefreshCw
                              className={`h-3.5 w-3.5 text-olive-700 ${
                                replacingId === item.id ? 'animate-spin' : ''
                              }`}
                            />
                            {replacingId === item.id ? 'Updating...' : 'Replace Image'}
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/avif"
                              className="hidden"
                              disabled={replacingId === item.id}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  replaceMediaFile.mutate({
                                    id: item.id,
                                    oldStoragePath: item.storage_path || '',
                                    itemCategory: item.category || 'safari',
                                    file,
                                  });
                                }
                                e.target.value = '';
                              }}
                            />
                          </label>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-[11px] h-auto py-2"
                            onClick={() => setAsHero.mutate(item.public_url)}
                          >
                            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                            Set Banner
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
