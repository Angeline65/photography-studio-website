import { createServerSupabaseClient } from '@/lib/supabase-server';
import { settingsToRecord } from '@/lib/utils';
import ContactSection from '@/components/sections/ContactSection';

export const revalidate = 60;

export default async function ContactPage() {
  let settings: Record<string, string> = {};

  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) settings = settingsToRecord(data);
  } catch (error) {
    console.error('Error fetching settings:', error);
  }

  return (
    <div className="pt-20">
      <ContactSection settings={settings} />
    </div>
  );
}
