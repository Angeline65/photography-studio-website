'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { Package, PackageFeature } from '@/types';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Package | null>(null);
  const [form, setForm] = useState({
    name: '',
    tagline: '',
    price: '',
    price_period: 'per session',
    is_featured: false,
    features: [] as PackageFeature[],
  });

  useEffect(() => { fetchPackages(); }, []);

  async function fetchPackages() {
    const supabase = getSupabase();
    const { data } = await supabase.from('packages').select('*').order('order_index');
    if (data) setPackages(data);
    setLoading(false);
  }

  function openModal(pkg?: Package) {
    if (pkg) {
      setEditing(pkg);
      setForm({
        name: pkg.name,
        tagline: pkg.tagline,
        price: pkg.price,
        price_period: pkg.price_period,
        is_featured: pkg.is_featured,
        features: pkg.features || [],
      });
    } else {
      setEditing(null);
      setForm({
        name: '',
        tagline: '',
        price: '',
        price_period: 'per session',
        is_featured: false,
        features: [{ text: '', included: true }],
      });
    }
    setModal(true);
  }

  async function handleSave() {
    const supabase = getSupabase();
    
    if (editing) {
      const { error } = await supabase.from('packages').update(form).eq('id', editing.id);
      if (error) toast.error('Failed to update package');
      else toast.success('Package updated');
    } else {
      const { error } = await supabase.from('packages').insert({ ...form, order_index: packages.length });
      if (error) toast.error('Failed to create package');
      else toast.success('Package created');
    }

    setModal(false);
    fetchPackages();
    await revalidateSite();
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this package?')) return;
    const supabase = getSupabase();
    const { error } = await supabase.from('packages').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else {
      toast.success('Package deleted');
      fetchPackages();
      await revalidateSite();
    }
  }

  function addFeature() {
    setForm({ ...form, features: [...form.features, { text: '', included: true }] });
  }

  function updateFeature(index: number, field: keyof PackageFeature, value: string | boolean) {
    const features = [...form.features];
    features[index] = { ...features[index], [field]: value };
    setForm({ ...form, features });
  }

  function removeFeature(index: number) {
    setForm({ ...form, features: form.features.filter((_, i) => i !== index) });
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Packages</h1>
          <p className="text-charcoal-400">Manage your photography packages and pricing.</p>
        </div>
        <Button onClick={() => openModal()}>Add Package</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div key={pkg.id} className={`rounded-2xl p-6 border ${pkg.is_featured ? 'border-gold-500 bg-gold-500/5' : 'border-charcoal-600 bg-charcoal-800'}`}>
            {pkg.is_featured && (
              <span className="inline-block bg-gold-500 text-charcoal-900 text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">Featured</span>
            )}
            <h3 className="font-heading text-xl font-bold text-white mb-1">{pkg.name}</h3>
            <p className="text-sm text-charcoal-400 italic mb-3">{pkg.tagline}</p>
            <p className="text-2xl font-bold text-gold-500 mb-4">{pkg.price}</p>
            <ul className="space-y-2 mb-6">
              {pkg.features.slice(0, 3).map((f, i) => (
                <li key={i} className={`text-sm flex items-center gap-2 ${f.included ? 'text-charcoal-200' : 'text-charcoal-500'}`}>
                  <span className={f.included ? 'text-gold-500' : 'text-charcoal-600'}>{f.included ? '✓' : '—'}</span>
                  {f.text}
                </li>
              ))}
              {pkg.features.length > 3 && <li className="text-xs text-charcoal-400">+{pkg.features.length - 3} more</li>}
            </ul>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => openModal(pkg)}>Edit</Button>
              <Button size="sm" variant="danger" onClick={() => handleDelete(pkg.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Package' : 'Add Package'} size="lg">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Tagline" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
            <Input label="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input label="Price Period" value={form.price_period} onChange={(e) => setForm({ ...form, price_period: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 text-sm text-charcoal-300">
            <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="w-4 h-4 accent-gold-500" />
            Featured package
          </label>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300">Features</label>
              <button onClick={addFeature} className="text-xs text-gold-500 hover:text-gold-400">+ Add Feature</button>
            </div>
            <div className="space-y-2">
              {form.features.map((feature, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={feature.text}
                    onChange={(e) => updateFeature(i, 'text', e.target.value)}
                    placeholder="Feature text"
                    className="flex-1 bg-charcoal-800 border border-charcoal-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-500"
                  />
                  <label className="flex items-center gap-1 text-xs text-charcoal-300">
                    <input type="checkbox" checked={feature.included} onChange={(e) => updateFeature(i, 'included', e.target.checked)} className="w-3 h-3 accent-gold-500" />
                    Included
                  </label>
                  <button onClick={() => removeFeature(i)} className="text-red-400 hover:text-red-300 p-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave}>{editing ? 'Save Changes' : 'Create Package'}</Button>
            <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
