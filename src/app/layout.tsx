import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Notification from '@/components/ui/Notification';
import FaviconUpdater from '@/components/layout/FaviconUpdater';
import LayoutWrapper from '@/components/layout/LayoutWrapper';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { settingsToRecord } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'V Creations — Capturing Moments That Last Forever',
  description: 'Premium photography studio specializing in weddings, portraits, family, maternity, fashion, events, and commercial photography.',
  keywords: ['photography', 'wedding photography', 'portrait photography', 'family photos', 'maternity shoot', 'fashion photography'],
  authors: [{ name: 'V Creations' }],
  openGraph: {
    title: 'V Creations — Capturing Moments That Last Forever',
    description: 'Premium photography studio specializing in weddings, portraits, family, maternity, fashion, events, and commercial photography.',
    type: 'website',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings: Record<string, string> = {};
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.from('site_settings').select('*');
    if (data) settings = settingsToRecord(data);
  } catch (error) {
    console.error('Error fetching settings in layout:', error);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <FaviconUpdater />
            <Notification />
            <LayoutWrapper settings={settings}>
              {children}
            </LayoutWrapper>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
