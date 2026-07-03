import { createServerSupabaseClient } from '@/lib/supabase-server';
import { settingsToRecord } from '@/lib/utils';
import AboutSection from '@/components/sections/AboutSection';

export const revalidate = 60;

export default async function AboutPage() {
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
      <AboutSection
        title={settings.about_title}
        description={settings.about_description}
        imageUrl={settings.about_image}
        years={settings.about_years}
        sessions={settings.about_sessions}
        satisfaction={settings.about_satisfaction}
      />
    </div>
  );
}
