'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

interface HeroSectionProps {
  heading?: string;
  subheading?: string;
  imageUrl?: string;
  ctaText?: string;
}

export default function HeroSection({
  heading = 'Capturing Moments That Last Forever',
  subheading = 'Specializing in weddings, portraits, family, maternity, fashion, events & commercial photography — we transform your most precious moments into timeless works of art.',
  imageUrl = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
  ctaText = 'Book a Session',
}: HeroSectionProps) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to book a photography session. Could you please share your availability, packages, and pricing?")}`;

  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.img
          src={imageUrl}
          alt="V Creations hero"
          className="w-full h-full object-cover"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block font-body text-xs font-semibold tracking-[5px] uppercase text-gold-500 mb-6"
          >
            Premium V Creations
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6"
          >
            {heading.split(' ').map((word, i) =>
              i === heading.split(' ').length - 1 ? (
                <em key={i} className="italic text-gold-500">{word}</em>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-subheading text-lg sm:text-xl text-white/70 max-w-xl leading-relaxed mb-10 font-light"
          >
            {subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button>{ctaText}</Button>
            </a>
            <a href="/portfolio">
              <Button variant="secondary">View Portfolio</Button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[0.65rem] tracking-[3px] uppercase text-white/60">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold-500 to-transparent" />
      </motion.div>
    </section>
  );
}
