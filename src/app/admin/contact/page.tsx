'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminContactPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    contact_phone: '',
    contact_email: '',
    contact_whatsapp: '',
    contact_address: '',
    contact_hours: '',
    contact_map_embed: '',
    social_instagram: '',
    social_facebook: '',
    social_pinterest: '',
    social_youtube: '',
  });

  useEffect(() => { fetchSettings(); }, []);

  async function fetchSettings() {
    const supabase = getSupabase();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) {
      const s: Record<string, string> = {};
      data.forEach((item) => { s[item.key] = item.value; });
      setForm({
        contact_phone: s.contact_phone || '',
        contact_email: s.contact_email || '',
        contact_whatsapp: s.contact_whatsapp || '',
        contact_address: s.contact_address || '',
        contact_hours: s.contact_hours || '',
        contact_map_embed: s.contact_map_embed || '',
        social_instagram: s.social_instagram || '',
        social_facebook: s.social_facebook || '',
        social_pinterest: s.social_pinterest || '',
        social_youtube: s.social_youtube || '',
      });
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    const supabase = getSupabase();
    
    for (const [key, value] of Object.entries(form)) {
      await supabase.from('site_settings').update({ value }).eq('key', key);
    }

    await revalidateSite();
    toast.success('Contact information updated');
    setSaving(false);
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">Contact Information</h1>
      <p className="text-charcoal-400 mb-8">Update your contact details and social media links.</p>

      <div className="max-w-2xl space-y-6">
        <div>
          <h2 className="font-heading text-xl font-bold text-white mb-4">Contact Details</h2>
          <div className="space-y-4">
            <Input label="Phone" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} />
            <Input label="Email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} />
            <Input label="WhatsApp Number (with country code)" value={form.contact_whatsapp} onChange={(e) => setForm({ ...form, contact_whatsapp: e.target.value })} />
            <Input label="Studio Address" value={form.contact_address} onChange={(e) => setForm({ ...form, contact_address: e.target.value })} />
            <Input label="Business Hours" value={form.contact_hours} onChange={(e) => setForm({ ...form, contact_hours: e.target.value })} />
            <Input label="Google Maps Embed URL" value={form.contact_map_embed} onChange={(e) => setForm({ ...form, contact_map_embed: e.target.value })} />
            <p className="text-xs text-charcoal-500 mt-1">
              Paste any Google Maps URL (share link, place URL, or embed URL). It will be automatically converted.
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-xl font-bold text-white mb-4">Social Media</h2>
          <div className="space-y-4">
            <Input label="Instagram URL" value={form.social_instagram} onChange={(e) => setForm({ ...form, social_instagram: e.target.value })} />
            <Input label="Facebook URL" value={form.social_facebook} onChange={(e) => setForm({ ...form, social_facebook: e.target.value })} />
            <Input label="Pinterest URL" value={form.social_pinterest} onChange={(e) => setForm({ ...form, social_pinterest: e.target.value })} />
            <Input label="YouTube URL" value={form.social_youtube} onChange={(e) => setForm({ ...form, social_youtube: e.target.value })} />
          </div>
        </div>

        <Button onClick={handleSave} loading={saving}>Save Changes</Button>
      </div>
    </div>
  );
}
