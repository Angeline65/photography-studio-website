'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
  const message = "Hi! I'd like to know more about your photography services.";
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-7 right-7 z-[999] w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform"
      animate={{
        boxShadow: [
          '0 4px 20px rgba(37, 211, 102, 0.4)',
          '0 4px 30px rgba(37, 211, 102, 0.6)',
          '0 4px 20px rgba(37, 211, 102, 0.4)',
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <svg className="w-7 h-7" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.915 15.915 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0Zm9.335 22.594c-.39 1.1-1.932 2.014-3.168 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.972-7.826-6.81-8.064-7.124-.228-.314-1.926-2.566-1.926-4.892 0-2.326 1.214-3.472 1.644-3.944.39-.43.918-.592 1.19-.592.136 0 .256.008.366.014.43.02.646.046.93.72.354.84 1.216 2.97 1.322 3.186.108.216.216.51.066.804-.138.3-.258.484-.476.74-.216.258-.446.458-.662.73-.198.24-.42.496-.172.928.248.426 1.1 1.812 2.364 2.936 1.628 1.446 2.998 1.896 3.424 2.104.426.208.68.176.928-.108.258-.3.998-1.162 1.258-1.552.252-.39.512-.324.858-.196.352.124 2.216 1.046 2.596 1.236.38.19.634.286.728.448.092.162.092.932-.298 2.032Z" />
      </svg>
    </motion.a>
  );
}
