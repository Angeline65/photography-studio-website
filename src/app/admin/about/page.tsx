'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Input';
import ImageUpload from '@/components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminAboutPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    about_title: '',
    about_description: '',
    about_image: '',
    about_years: '',
    about_sessions: '',
    about_satisfaction: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => { fetchSettings(); }, []);

  async function fetchSettings() {
    const supabase = getSupabase();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) {
      const s: Record<string, string> = {};
      data.forEach((item) => { s[item.key] = item.value; });
      setForm({
        about_title: s.about_title || '',
        about_description: s.about_description || '',
        about_image: s.about_image || '',
        about_years: s.about_years || '',
        about_sessions: s.about_sessions || '',
        about_satisfaction: s.about_satisfaction || '',
      });
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    const supabase = getSupabase();
    let imageUrl = form.about_image;

    if (imageFile) {
      const ext = imageFile.name.split('.').pop();
      const fileName = `about-${Date.now()}.${ext}`;
      const { data, error } = await supabase.storage.from('uploads').upload(fileName, imageFile);
      if (error) { toast.error('Failed to upload image'); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(data.path);
      imageUrl = urlData.publicUrl;
    }

    const updates = [
      { key: 'about_title', value: form.about_title },
      { key: 'about_description', value: form.about_description },
      { key: 'about_image', value: imageUrl },
      { key: 'about_years', value: form.about_years },
      { key: 'about_sessions', value: form.about_sessions },
      { key: 'about_satisfaction', value: form.about_satisfaction },
    ];

    for (const update of updates) {
      await supabase.from('site_settings').update({ value: update.value }).eq('key', update.key);
    }

    await revalidateSite();
    toast.success('About section updated');
    setSaving(false);
    setImageFile(null);
    fetchSettings();
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">About Section</h1>
      <p className="text-charcoal-400 mb-8">Edit your studio story and statistics.</p>

      <div className="max-w-2xl space-y-6">
        <Input label="Title" value={form.about_title} onChange={(e) => setForm({ ...form, about_title: e.target.value })} />
        <Textarea label="Description" value={form.about_description} onChange={(e) => setForm({ ...form, about_description: e.target.value })} />
        
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Studio Photo</label>
          <ImageUpload onUpload={(files) => { if (files[0]) setImageFile(files[0]); }} preview={form.about_image} />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <Input label="Years of Experience" value={form.about_years} onChange={(e) => setForm({ ...form, about_years: e.target.value })} />
          <Input label="Sessions Completed" value={form.about_sessions} onChange={(e) => setForm({ ...form, about_sessions: e.target.value })} />
          <Input label="Satisfaction Rate (%)" value={form.about_satisfaction} onChange={(e) => setForm({ ...form, about_satisfaction: e.target.value })} />
        </div>

        <Button onClick={handleSave} loading={saving}>Save Changes</Button>
      </div>
    </div>
  );
}
