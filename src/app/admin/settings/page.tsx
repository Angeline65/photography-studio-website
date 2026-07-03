'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import ImageUpload from '@/components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    brand_logo: '',
    brand_favicon: '',
    brand_footer_text: '',
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [faviconFile, setFaviconFile] = useState<File | null>(null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const [removeFavicon, setRemoveFavicon] = useState(false);

  useEffect(() => { fetchSettings(); }, []);

  async function fetchSettings() {
    const supabase = getSupabase();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) {
      const s: Record<string, string> = {};
      data.forEach((item) => { s[item.key] = item.value; });
      setForm({
        brand_logo: s.brand_logo || '',
        brand_favicon: s.brand_favicon || '',
        brand_footer_text: s.brand_footer_text || '',
      });
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    const supabase = getSupabase();
    let logoUrl = form.brand_logo;
    let faviconUrl = form.brand_favicon;

    if (removeLogo) {
      logoUrl = '';
    } else if (logoFile) {
      const ext = logoFile.name.split('.').pop();
      const fileName = `logo-${Date.now()}.${ext}`;
      const { data, error } = await supabase.storage.from('uploads').upload(fileName, logoFile);
      if (error) { toast.error('Failed to upload logo'); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(data.path);
      logoUrl = urlData.publicUrl;
    }

    if (removeFavicon) {
      faviconUrl = '';
    } else if (faviconFile) {
      const ext = faviconFile.name.split('.').pop();
      const fileName = `favicon-${Date.now()}.${ext}`;
      const { data, error } = await supabase.storage.from('uploads').upload(fileName, faviconFile);
      if (error) { toast.error('Failed to upload favicon'); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(data.path);
      faviconUrl = urlData.publicUrl;
    }

    const updates = [
      { key: 'brand_logo', value: logoUrl },
      { key: 'brand_favicon', value: faviconUrl },
      { key: 'brand_footer_text', value: form.brand_footer_text },
    ];

    for (const update of updates) {
      await supabase.from('site_settings').update({ value: update.value }).eq('key', update.key);
    }

    await revalidateSite();
    toast.success('Settings updated');
    setSaving(false);
    setLogoFile(null);
    setFaviconFile(null);
    setRemoveLogo(false);
    setRemoveFavicon(false);
    fetchSettings();
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">Website Settings</h1>
      <p className="text-charcoal-400 mb-8">Manage branding and general settings.</p>

      <div className="max-w-2xl space-y-6">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Logo</label>
          <div className="space-y-2">
            <ImageUpload onUpload={(files) => { if (files[0]) { setLogoFile(files[0]); setRemoveLogo(false); } }} preview={removeLogo ? null : form.brand_logo} />
            {form.brand_logo && !removeLogo && (
              <button
                type="button"
                onClick={() => { setRemoveLogo(true); setLogoFile(null); }}
                className="text-xs text-red-400 hover:text-red-300 underline"
              >
                Remove logo
              </button>
            )}
            {removeLogo && (
              <button
                type="button"
                onClick={() => setRemoveLogo(false)}
                className="text-xs text-charcoal-400 hover:text-white underline"
              >
                Undo remove
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Favicon</label>
          <div className="space-y-2">
            <ImageUpload onUpload={(files) => { if (files[0]) { setFaviconFile(files[0]); setRemoveFavicon(false); } }} preview={removeFavicon ? null : form.brand_favicon} />
            {form.brand_favicon && !removeFavicon && (
              <button
                type="button"
                onClick={() => { setRemoveFavicon(true); setFaviconFile(null); }}
                className="text-xs text-red-400 hover:text-red-300 underline"
              >
                Remove favicon
              </button>
            )}
            {removeFavicon && (
              <button
                type="button"
                onClick={() => setRemoveFavicon(false)}
                className="text-xs text-charcoal-400 hover:text-white underline"
              >
                Undo remove
              </button>
            )}
          </div>
        </div>

        <Input label="Footer Text" value={form.brand_footer_text} onChange={(e) => setForm({ ...form, brand_footer_text: e.target.value })} />

        <Button onClick={handleSave} loading={saving}>Save Changes</Button>
      </div>
    </div>
  );
}
