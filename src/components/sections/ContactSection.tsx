'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ContactSectionProps {
  settings?: Record<string, string>;
}

// Helper function to convert any Google Maps URL to embeddable format
function convertToEmbedUrl(url: string): string {
  if (!url) return '';
  
  // If it's already an embed URL, return as-is
  if (url.includes('/maps/embed')) {
    return url;
  }
  
  // Extract coordinates from various Google Maps URL formats
  // Format 1: @lat,lng,zoom
  const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (coordMatch) {
    const lat = coordMatch[1];
    const lng = coordMatch[2];
    return `https://maps.google.com/maps?q=${lat},${lng}&output=embed`;
  }
  
  // Format 2: place name or address in the URL
  const placeMatch = url.match(/\/place\/([^\/]+)/);
  if (placeMatch) {
    const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
    return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&output=embed`;
  }
  
  // Format 3: search query
  const searchMatch = url.match(/[?&]q=([^&]+)/);
  if (searchMatch) {
    const query = decodeURIComponent(searchMatch[1]);
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  }
  
  // Fallback: try to use the entire URL as a query
  return `https://maps.google.com/maps?q=${encodeURIComponent(url)}&output=embed`;
}

export default function ContactSection({ settings }: ContactSectionProps) {
  const phone = settings?.contact_phone || '+91 98765 43210';
  const email = settings?.contact_email || 'hello@photographystudio.in';
  const address = settings?.contact_address || '42, Creative Lane, Bandra West, Mumbai, Maharashtra 400050';
  const hours = settings?.contact_hours || 'Mon – Fri: 9:00 AM – 7:00 PM | Sat: 10:00 AM – 5:00 PM';
  const mapEmbed = settings?.contact_map_embed || '';
  const embedUrl = convertToEmbedUrl(mapEmbed);

  const contactInfo = [
    { icon: 'phone', label: 'Phone', value: phone },
    { icon: 'email', label: 'Email', value: email },
    { icon: 'location', label: 'Studio Address', value: address },
    { icon: 'clock', label: 'Business Hours', value: hours },
  ];

  return (
    <section className="py-28 bg-charcoal-800" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs font-semibold tracking-[4px] uppercase text-gold-500 mb-4 block">Get In Touch</span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-5">Contact Us</h2>
          <p className="font-subheading text-lg text-charcoal-300 italic max-w-lg mx-auto">
            Ready to create something beautiful? We&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-8"
          >
            {contactInfo.map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    {item.icon === 'phone' && <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25Z" />}
                    {item.icon === 'email' && <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />}
                    {item.icon === 'location' && <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0Z" />}
                    {item.icon === 'clock' && <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0Z" />}
                  </svg>
                </div>
                <div>
                  <strong className="text-sm text-white block mb-1">{item.label}</strong>
                  <p className="text-sm text-charcoal-300 leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Map */}
        {embedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl overflow-hidden border border-charcoal-600"
          >
            <iframe
              src={embedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio location"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
