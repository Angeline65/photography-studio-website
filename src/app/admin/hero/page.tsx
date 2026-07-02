'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Input';
import ImageUpload from '@/components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminHeroPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    hero_heading: '',
    hero_subheading: '',
    hero_image: '',
    hero_cta_text: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => { fetchSettings(); }, []);

  async function fetchSettings() {
    const supabase = getSupabase();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) {
      const settings: Record<string, string> = {};
      data.forEach((s) => { settings[s.key] = s.value; });
      setForm({
        hero_heading: settings.hero_heading || '',
        hero_subheading: settings.hero_subheading || '',
        hero_image: settings.hero_image || '',
        hero_cta_text: settings.hero_cta_text || '',
      });
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    const supabase = getSupabase();
    let imageUrl = form.hero_image;

    if (imageFile) {
      const ext = imageFile.name.split('.').pop();
      const fileName = `hero-${Date.now()}.${ext}`;
      const { data, error } = await supabase.storage.from('uploads').upload(fileName, imageFile);
      if (error) { toast.error('Failed to upload image'); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(data.path);
      imageUrl = urlData.publicUrl;
    }

    const updates = [
      { key: 'hero_heading', value: form.hero_heading },
      { key: 'hero_subheading', value: form.hero_subheading },
      { key: 'hero_image', value: imageUrl },
      { key: 'hero_cta_text', value: form.hero_cta_text },
    ];

    for (const update of updates) {
      await supabase.from('site_settings').update({ value: update.value }).eq('key', update.key);
    }

    await revalidateSite();
    toast.success('Hero section updated');
    setSaving(false);
    setImageFile(null);
    fetchSettings();
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">Hero Section</h1>
      <p className="text-charcoal-400 mb-8">Customize the main hero section of your homepage.</p>

      <div className="max-w-2xl space-y-6">
        <Input label="Heading" value={form.hero_heading} onChange={(e) => setForm({ ...form, hero_heading: e.target.value })} />
        <Textarea label="Subheading" value={form.hero_subheading} onChange={(e) => setForm({ ...form, hero_subheading: e.target.value })} />
        <Input label="CTA Button Text" value={form.hero_cta_text} onChange={(e) => setForm({ ...form, hero_cta_text: e.target.value })} />
        
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Background Image</label>
          <ImageUpload onUpload={(files) => { if (files[0]) setImageFile(files[0]); }} preview={form.hero_image} />
        </div>

        <Button onClick={handleSave} loading={saving}>Save Changes</Button>
      </div>
    </div>
  );
}
