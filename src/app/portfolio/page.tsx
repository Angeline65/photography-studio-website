import { createServerSupabaseClient } from '@/lib/supabase-server';
import PortfolioSection from '@/components/sections/PortfolioSection';

export const revalidate = 60;

export default async function PortfolioPage() {
  let images: any[] = [];

  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.from('gallery_images').select('*').order('order_index');
    if (data) images = data;
  } catch (error) {
    console.error('Error fetching images:', error);
  }

  return (
    <div className="pt-20">
      <PortfolioSection images={images} />
    </div>
  );
}
