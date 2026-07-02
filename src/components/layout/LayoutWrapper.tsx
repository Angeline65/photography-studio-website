'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';

interface LayoutWrapperProps {
  children: React.ReactNode;
  settings?: Record<string, string>;
}

export default function LayoutWrapper({ children, settings }: LayoutWrapperProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Header />}
      <main>{children}</main>
      {!isAdmin && <Footer settings={settings} />}
      {!isAdmin && <WhatsAppButton />}
    </>
  );
}
