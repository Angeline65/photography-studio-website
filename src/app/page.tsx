import { createServerSupabaseClient } from '@/lib/supabase-server';
import { settingsToRecord } from '@/lib/utils';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import PackagesSection from '@/components/sections/PackagesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactSection from '@/components/sections/ContactSection';
import { FAQ_DATA } from '@/types';

export const revalidate = 60;

export default async function HomePage() {
  let settings: Record<string, string> = {};
  let images: any[] = [];
  let packages: any[] = [];
  let testimonials: any[] = [];

  try {
    const supabase = await createServerSupabaseClient();

    const [settingsRes, imagesRes, packagesRes, testimonialsRes] = await Promise.all([
      supabase.from('site_settings').select('*'),
      supabase.from('gallery_images').select('*').order('order_index'),
      supabase.from('packages').select('*').order('order_index'),
      supabase.from('testimonials').select('*').order('order_index'),
    ]);

    if (settingsRes.data) settings = settingsToRecord(settingsRes.data);
    if (imagesRes.data) images = imagesRes.data;
    if (packagesRes.data) packages = packagesRes.data;
    if (testimonialsRes.data) testimonials = testimonialsRes.data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }

  return (
    <>
      <HeroSection
        heading={settings.hero_heading}
        subheading={settings.hero_subheading}
        imageUrl={settings.hero_image}
        ctaText={settings.hero_cta_text}
      />
      <AboutSection
        title={settings.about_title}
        description={settings.about_description}
        imageUrl={settings.about_image}
        years={settings.about_years}
        sessions={settings.about_sessions}
        satisfaction={settings.about_satisfaction}
      />
      <PortfolioSection images={images} />
      <PackagesSection packages={packages} />
      <TestimonialsSection testimonials={testimonials} />
      <FAQSection faqs={FAQ_DATA} />
      <ContactSection settings={settings} />
    </>
  );
}
