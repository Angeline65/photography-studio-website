'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AboutSectionProps {
  title?: string;
  description?: string;
  imageUrl?: string;
  years?: string;
  sessions?: string;
  satisfaction?: string;
}

export default function AboutSection({
  title = 'Where Passion Meets the Perfect Frame',
  description = 'For over a decade, V Creations has been the trusted name in premium photography. Founded on a deep passion for visual storytelling, we believe every photograph should evoke emotion, preserve memory, and stand as a work of art.',
  imageUrl = 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80',
  years = '12',
  sessions = '2500',
  satisfaction = '98',
}: AboutSectionProps) {
  const stats = [
    { value: `${years}+`, label: 'Years Experience' },
    { value: `${sessions}+`, label: 'Sessions Completed' },
    { value: `${satisfaction}%`, label: 'Happy Clients' },
  ];

  return (
    <section className="py-28 bg-charcoal-900 dark:bg-charcoal-900" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={imageUrl}
              alt="V Creations"
              className="w-full h-[500px] lg:h-[600px] object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-5 -left-5 w-24 h-24 border-2 border-gold-500 rounded-2xl opacity-30" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="font-body text-xs font-semibold tracking-[4px] uppercase text-gold-500 mb-4 block">
              Our Story
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              {title}
            </h2>
            <p className="text-charcoal-300 leading-relaxed mb-6">{description}</p>
            <p className="text-charcoal-300 leading-relaxed mb-10">
              Our creative vision is rooted in cinematic aesthetics and authentic connection. We don&apos;t just take photos — we craft personalized experiences tailored to your unique story.
            </p>

            {/* Stats */}
            <div className="flex gap-10 pt-10 border-t border-charcoal-700">
              {stats.map((stat, i) => (
                <div key={i}>
                  <span className="font-heading text-4xl font-bold text-gold-500 block leading-none">
                    {stat.value}
                  </span>
                  <span className="text-xs text-charcoal-400 uppercase tracking-wider mt-2 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
