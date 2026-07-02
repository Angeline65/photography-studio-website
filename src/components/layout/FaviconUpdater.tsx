'use client';

import { useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';

export default function FaviconUpdater() {
  useEffect(() => {
    async function fetchFavicon() {
      const supabase = getSupabase();
      const { data } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'brand_favicon')
        .single();

      if (data?.value) {
        let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.href = data.value;
      }
    }
    fetchFavicon();
  }, []);

  return null;
}
