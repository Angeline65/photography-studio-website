'use client';

import React, { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { DashboardStats } from '@/types';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPhotos: 0,
    totalPackages: 0,
    totalTestimonials: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const supabase = getSupabase();
      const [photosRes, packagesRes, testimonialsRes] = await Promise.all([
        supabase.from('gallery_images').select('id', { count: 'exact', head: true }),
        supabase.from('packages').select('id', { count: 'exact', head: true }),
        supabase.from('testimonials').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        totalPhotos: photosRes.count || 0,
        totalPackages: packagesRes.count || 0,
        totalTestimonials: testimonialsRes.count || 0,
      });
      setLoading(false);
    }
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Photos', value: stats.totalPhotos, color: 'from-gold-500/20 to-gold-600/10', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { label: 'Packages', value: stats.totalPackages, color: 'from-blue-500/20 to-blue-600/10', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { label: 'Testimonials', value: stats.totalTestimonials, color: 'from-purple-500/20 to-purple-600/10', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-charcoal-400 mb-8">Welcome back! Here&apos;s an overview of your studio.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <div
            key={i}
            className={`bg-gradient-to-br ${card.color} border border-charcoal-600 rounded-2xl p-6`}
          >
            <div className="flex items-center justify-between mb-4">
              <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
              </svg>
            </div>
            <p className="text-3xl font-bold text-white">{card.value}</p>
            <p className="text-sm text-charcoal-300 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="font-heading text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Manage Gallery', href: '/admin/gallery', desc: 'Upload and organize photos' },
            { label: 'Edit Packages', href: '/admin/packages', desc: 'Update pricing and features' },
          ].map((action, i) => (
            <a
              key={i}
              href={action.href}
              className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-5 hover:border-gold-500/50 transition-all group"
            >
              <h3 className="font-semibold text-white group-hover:text-gold-500 transition-colors">{action.label}</h3>
              <p className="text-sm text-charcoal-400 mt-1">{action.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
