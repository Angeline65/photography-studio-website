import { createServerSupabaseClient } from '@/lib/supabase-server';
import PackagesSection from '@/components/sections/PackagesSection';

export const revalidate = 60;

export default async function ServicesPage() {
  let packages: any[] = [];

  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.from('packages').select('*').order('order_index');
    if (data) packages = data;
  } catch (error) {
    console.error('Error fetching packages:', error);
  }

  return (
    <div className="pt-20">
      <PackagesSection packages={packages} />
    </div>
  );
}
