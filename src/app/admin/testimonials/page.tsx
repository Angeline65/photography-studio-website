'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { Testimonial } from '@/types';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import ImageUpload from '@/components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ name: '', role: '', text: '', rating: 5, image_url: '' });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => { fetchTestimonials(); }, []);

  async function fetchTestimonials() {
    const supabase = getSupabase();
    const { data } = await supabase.from('testimonials').select('*').order('order_index');
    if (data) setTestimonials(data);
    setLoading(false);
  }

  function openModal(t?: Testimonial) {
    if (t) {
      setEditing(t);
      setForm({ name: t.name, role: t.role, text: t.text, rating: t.rating, image_url: t.image_url || '' });
    } else {
      setEditing(null);
      setForm({ name: '', role: '', text: '', rating: 5, image_url: '' });
    }
    setImageFile(null);
    setModal(true);
  }

  async function handleSave() {
    const supabase = getSupabase();
    let imageUrl = form.image_url;

    if (imageFile) {
      const ext = imageFile.name.split('.').pop();
      const fileName = `testimonial-${Date.now()}.${ext}`;
      const { data, error } = await supabase.storage.from('uploads').upload(fileName, imageFile);
      if (error) { toast.error('Failed to upload image'); return; }
      const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(data.path);
      imageUrl = urlData.publicUrl;
    }

    const payload = { ...form, image_url: imageUrl };

    if (editing) {
      const { error } = await supabase.from('testimonials').update(payload).eq('id', editing.id);
      if (error) toast.error('Failed to update');
      else toast.success('Testimonial updated');
    } else {
      const { error } = await supabase.from('testimonials').insert({ ...payload, order_index: testimonials.length });
      if (error) toast.error('Failed to create');
      else toast.success('Testimonial added');
    }

    setModal(false);
    fetchTestimonials();
    await revalidateSite();
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this testimonial?')) return;
    const supabase = getSupabase();
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { 
      toast.success('Deleted'); 
      fetchTestimonials(); 
      await revalidateSite();
    }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Testimonials</h1>
          <p className="text-charcoal-400">Manage client reviews and feedback.</p>
        </div>
        <Button onClick={() => openModal()}>Add Testimonial</Button>
      </div>

      <div className="space-y-4">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 flex gap-6">
            {t.image_url && <img src={t.image_url} alt={t.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" />}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-white">{t.name}</h3>
                <span className="text-xs text-charcoal-400">{t.role}</span>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-gold-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-sm text-charcoal-300 line-clamp-2">{t.text}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button size="sm" variant="secondary" onClick={() => openModal(t)}>Edit</Button>
              <Button size="sm" variant="danger" onClick={() => handleDelete(t.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {testimonials.length === 0 && <p className="text-center text-charcoal-400 py-20">No testimonials yet.</p>}

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Testimonial' : 'Add Testimonial'} size="lg">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </div>
          <Textarea label="Testimonial" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setForm({ ...form, rating: star })} className="p-1">
                  <svg className={`w-6 h-6 ${star <= form.rating ? 'text-gold-500' : 'text-charcoal-600'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 mb-2 block">Customer Photo</label>
            <ImageUpload onUpload={(files) => { if (files[0]) setImageFile(files[0]); }} preview={form.image_url} />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave}>{editing ? 'Save Changes' : 'Add Testimonial'}</Button>
            <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
