'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { GalleryImage } from '@/types';
import { GALLERY_CATEGORIES } from '@/types';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import ImageUpload from '@/components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { revalidateSite } from '../actions';

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [uploadCategory, setUploadCategory] = useState('weddings');
  const [uploadKey, setUploadKey] = useState(0);
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);

  useEffect(() => { 
    fetchImages();
    fetchCustomCategories();
  }, []);

  async function fetchCustomCategories() {
    const supabase = getSupabase();
    const { data } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'custom_gallery_categories')
      .single();
    
    if (data?.value) {
      try {
        const categories = JSON.parse(data.value);
        setCustomCategories(categories);
      } catch (e) {
        console.error('Failed to parse custom categories:', e);
      }
    }
  }

  async function addCustomCategory() {
    if (!newCategory.trim()) return;
    
    const slug = newCategory.trim().toLowerCase().replace(/\s+/g, '-');
    const allCategories = [...GALLERY_CATEGORIES.filter(c => c !== 'all'), ...customCategories];
    
    if (allCategories.includes(slug)) {
      toast.error('Category already exists');
      return;
    }
    
    const updatedCategories = [...customCategories, slug];
    const supabase = getSupabase();
    
    const { error } = await supabase
      .from('site_settings')
      .update({ value: JSON.stringify(updatedCategories) })
      .eq('key', 'custom_gallery_categories');
    
    if (error) {
      toast.error('Failed to add category');
      return;
    }
    
    setCustomCategories(updatedCategories);
    setNewCategory('');
    setShowNewCategoryInput(false);
    setUploadCategory(slug);
    await revalidateSite();
    toast.success('Category added');
  }

  async function deleteCustomCategory(category: string) {
    const imagesInCategory = images.filter(img => img.category === category);
    if (imagesInCategory.length > 0) {
      if (!confirm(`There are ${imagesInCategory.length} image(s) in this category. Delete anyway?`)) {
        return;
      }
      
      // Delete images in this category
      const supabase = getSupabase();
      for (const img of imagesInCategory) {
        if (img.image_url) {
          const path = img.image_url.split('/').pop();
          if (path) await supabase.storage.from('gallery').remove([path]);
        }
        await supabase.from('gallery_images').delete().eq('id', img.id);
      }
    }
    
    const updatedCategories = customCategories.filter(c => c !== category);
    const supabase = getSupabase();
    
    const { error } = await supabase
      .from('site_settings')
      .update({ value: JSON.stringify(updatedCategories) })
      .eq('key', 'custom_gallery_categories');
    
    if (error) {
      toast.error('Failed to delete category');
      return;
    }
    
    setCustomCategories(updatedCategories);
    if (uploadCategory === category) {
      setUploadCategory('weddings');
    }
    fetchImages();
    await revalidateSite();
    toast.success('Category deleted');
  }

  async function fetchImages() {
    const supabase = getSupabase();
    const { data, error } = await supabase.from('gallery_images').select('*').order('order_index');
    if (error) toast.error('Failed to load images');
    else setImages(data || []);
    setLoading(false);
  }

  async function handleUpload(files: File[]) {
    if (!files || files.length === 0) return;
    setUploading(true);
    const supabase = getSupabase();
    let successCount = 0;
    let failCount = 0;
    
    for (const file of files) {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
      
      const { data, error } = await supabase.storage.from('gallery').upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });
      
      if (error) {
        console.error('Storage upload error:', error);
        toast.error(`Failed to upload ${file.name}: ${error.message}`);
        failCount++;
        continue;
      }

      const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(data.path);
      
      const { error: dbError } = await supabase.from('gallery_images').insert({
        title: file.name.replace(/\.[^/.]+$/, ''),
        category: uploadCategory,
        image_url: urlData.publicUrl,
        order_index: images.length + successCount,
      });

      if (dbError) {
        console.error('Database insert error:', dbError);
        toast.error(`Failed to save ${file.name}: ${dbError.message}`);
        failCount++;
      } else {
        successCount++;
      }
    }

    if (successCount > 0) {
      toast.success(`${successCount} image${successCount > 1 ? 's' : ''} uploaded successfully`);
      setUploadKey((k) => k + 1);
      fetchImages();
      await revalidateSite();
    } else if (failCount > 0) {
      toast.error('No images were uploaded. Check the console for details.');
    }

    setUploading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this image?')) return;
    
    const supabase = getSupabase();
    const image = images.find((i) => i.id === id);
    
    if (image?.image_url) {
      const path = image.image_url.split('/').pop();
      if (path) await supabase.storage.from('gallery').remove([path]);
    }

    const { error } = await supabase.from('gallery_images').delete().eq('id', id);
    
    if (error) toast.error('Failed to delete image');
    else {
      toast.success('Image deleted');
      fetchImages();
      await revalidateSite();
    }
  }

  function openEditModal(image: GalleryImage) {
    setEditingImage(image);
    setEditTitle(image.title);
    setEditCategory(image.category);
    setEditModal(true);
  }

  async function handleSaveEdit() {
    if (!editingImage) return;
    
    const supabase = getSupabase();
    const { error } = await supabase
      .from('gallery_images')
      .update({ title: editTitle, category: editCategory })
      .eq('id', editingImage.id);

    if (error) toast.error('Failed to update image');
    else {
      toast.success('Image updated');
      setEditModal(false);
      fetchImages();
      await revalidateSite();
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">Gallery Management</h1>
      <p className="text-charcoal-400 mb-8">Upload, edit, and organize your portfolio images.</p>

      {/* Upload Area */}
      <div className="mb-8">
        <div className="mb-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300">Category for new uploads</label>
            <div className="flex gap-2 items-start">
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="flex-1 max-w-md bg-charcoal-800 border border-charcoal-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500"
              >
                {GALLERY_CATEGORIES.filter((c) => c !== 'all').map((cat) => (
                  <option key={cat} value={cat} className="capitalize">{cat}</option>
                ))}
                {customCategories.map((cat) => (
                  <option key={cat} value={cat} className="capitalize">{cat}</option>
                ))}
              </select>
              <button
                onClick={() => setShowNewCategoryInput(!showNewCategoryInput)}
                className="px-4 py-3 bg-gold-500 text-charcoal-900 rounded-xl text-sm font-medium hover:bg-gold-400 transition-colors"
              >
                + New
              </button>
            </div>
            
            {showNewCategoryInput && (
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter category name"
                  className="flex-1 max-w-md bg-charcoal-800 border border-charcoal-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomCategory();
                    }
                  }}
                />
                <Button onClick={addCustomCategory}>Add</Button>
                <Button variant="secondary" onClick={() => { setShowNewCategoryInput(false); setNewCategory(''); }}>Cancel</Button>
              </div>
            )}
            
            {customCategories.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs text-charcoal-400">Custom categories:</span>
                {customCategories.map((cat) => (
                  <span key={cat} className="inline-flex items-center gap-1 px-2 py-1 bg-charcoal-700 rounded-lg text-xs text-white capitalize">
                    {cat}
                    <button
                      onClick={() => deleteCustomCategory(cat)}
                      className="text-charcoal-400 hover:text-red-400 transition-colors"
                      aria-label={`Delete ${cat}`}
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <ImageUpload
          key={uploadKey}
          onUpload={handleUpload}
          multiple={true}
          label="Upload Gallery Images"
        />
        {uploading && (
          <p className="text-sm text-gold-500 mt-3">Uploading images...</p>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {images.map((image) => (
          <div key={image.id} className="relative group rounded-xl overflow-hidden bg-charcoal-800 border border-charcoal-600">
            <img src={image.image_url} alt={image.title} className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={() => openEditModal(image)}
                className="w-10 h-10 rounded-full bg-gold-500 text-charcoal-900 flex items-center justify-center hover:bg-gold-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => handleDelete(image.id)}
                className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <div className="p-3">
              <p className="text-sm text-white truncate">{image.title}</p>
              <p className="text-xs text-charcoal-400 capitalize">{image.category}</p>
            </div>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <p className="text-center text-charcoal-400 py-20">No images uploaded yet.</p>
      )}

      {/* Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Image">
        <div className="space-y-4">
          <Input
            label="Title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-300">Category</label>
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="w-full bg-charcoal-800 border border-charcoal-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500"
            >
              {GALLERY_CATEGORIES.filter((c) => c !== 'all').map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
              {customCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleSaveEdit}>Save Changes</Button>
            <Button variant="secondary" onClick={() => setEditModal(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
