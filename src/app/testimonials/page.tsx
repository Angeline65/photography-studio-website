import { createServerSupabaseClient } from '@/lib/supabase-server';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export const revalidate = 60;

export default async function TestimonialsPage() {
  let testimonials: any[] = [];

  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.from('testimonials').select('*').order('order_index');
    if (data) testimonials = data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
  }

  return (
    <div className="pt-20">
      <TestimonialsSection testimonials={testimonials} />
    </div>
  );
}
