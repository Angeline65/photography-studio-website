'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSupabase } from '@/lib/supabase';
import type { GalleryImage } from '@/types';
import { GALLERY_CATEGORIES } from '@/types';

interface PortfolioSectionProps {
  images?: GalleryImage[];
}

export default function PortfolioSection({ images = [] }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [customCategories, setCustomCategories] = useState<string[]>([]);

  useEffect(() => {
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
    fetchCustomCategories();
  }, []);

  const allCategories = [...GALLERY_CATEGORIES.filter(c => c !== 'all'), ...customCategories];

  const handleImageError = (imgId: string) => {
    setFailedImages((prev) => new Set(prev).add(imgId));
  };

  const filtered = activeFilter === 'all'
    ? images
    : images.filter((img) => img.category === activeFilter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((prev) => prev !== null ? (prev - 1 + filtered.length) % filtered.length : null);
  const nextImage = () => setLightboxIndex((prev) => prev !== null ? (prev + 1) % filtered.length : null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  }, [lightboxIndex, filtered.length]);

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <section className="py-28 bg-charcoal-800" id="portfolio">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs font-semibold tracking-[4px] uppercase text-gold-500 mb-4 block">Our Work</span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-5">Curated Portfolio</h2>
          <p className="font-subheading text-lg text-charcoal-300 italic max-w-lg mx-auto">
            A glimpse into the moments we&apos;ve had the privilege to capture
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2.5 text-xs font-medium uppercase tracking-wider rounded-full border transition-all duration-300 ${
              activeFilter === 'all'
                ? 'bg-gold-500 text-charcoal-900 border-gold-500'
                : 'border-charcoal-500 text-charcoal-300 hover:border-gold-500 hover:text-gold-500'
            }`}
          >
            all
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-wider rounded-full border transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gold-500 text-charcoal-900 border-gold-500'
                  : 'border-charcoal-500 text-charcoal-300 hover:border-gold-500 hover:text-gold-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => {
              const isEager = i < 3;
              const hasFailed = failedImages.has(img.id);
              const srcSet = img.image_url
                ? `${img.image_url.replace('w=800', 'w=400')} 400w, ${img.image_url.replace('w=800', 'w=800')} 800w`
                : undefined;
              return (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="mb-5 rounded-xl overflow-hidden relative cursor-pointer group break-inside-avoid bg-charcoal-700"
                  onClick={() => openLightbox(i)}
                >
                  {hasFailed ? (
                    <div className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2 bg-charcoal-700">
                      <svg className="w-10 h-10 text-charcoal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                      </svg>
                      <span className="text-xs text-charcoal-500">Image unavailable</span>
                    </div>
                  ) : (
                    <img
                      src={img.image_url}
                      srcSet={srcSet}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt={img.title}
                      className="w-full block transition-transform duration-500 group-hover:scale-105"
                      loading={isEager ? 'eager' : 'lazy'}
                      decoding={isEager ? 'sync' : 'async'}
                      width={800}
                      height={600}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(img.id)}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-[0.65rem] uppercase tracking-[2px] text-gold-500 mb-0.5 block">{img.category}</span>
                    <h3 className="font-heading text-base text-white leading-tight">{img.title}</h3>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-charcoal-400 py-20">No images in this category yet.</p>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-charcoal-900 transition-all z-10">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-charcoal-900 transition-all z-10">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-gold-500 hover:text-charcoal-900 transition-all z-10">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-5xl max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].image_url}
                alt={filtered[lightboxIndex].title}
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
              <p className="text-center mt-4 font-subheading text-lg text-charcoal-300 italic">
                {filtered[lightboxIndex].title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
