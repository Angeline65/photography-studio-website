'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { Package } from '@/types';
import Button from '@/components/ui/Button';

interface PackagesSectionProps {
  packages?: Package[];
}

export default function PackagesSection({ packages = [] }: PackagesSectionProps) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

  return (
    <section className="py-28 bg-charcoal-900" id="packages">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs font-semibold tracking-[4px] uppercase text-gold-500 mb-4 block">Investment</span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-5">Our Packages</h2>
          <p className="font-subheading text-lg text-charcoal-300 italic max-w-lg mx-auto">
            Transparent pricing with no hidden fees
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                pkg.is_featured
                  ? 'bg-gradient-to-b from-gold-500/10 to-charcoal-800 border-2 border-gold-500 shadow-2xl shadow-gold-500/10'
                  : 'bg-charcoal-800 border border-charcoal-600'
              }`}
            >
              {pkg.is_featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-500 text-charcoal-900 text-[0.65rem] font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="font-heading text-2xl font-bold text-white mb-1">{pkg.name}</h3>
                <p className="text-sm text-charcoal-400 italic">{pkg.tagline}</p>
              </div>

              <div className="text-center py-6 border-b border-charcoal-600 mb-6">
                <span className="font-heading text-4xl font-bold text-gold-500">{pkg.price}</span>
                <span className="text-sm text-charcoal-400 block mt-1">{pkg.price_period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, j) => (
                  <li key={j} className={`flex items-center gap-3 text-sm ${feature.included ? 'text-charcoal-200' : 'text-charcoal-500'}`}>
                    <span className={`text-xs font-bold ${feature.included ? 'text-gold-500' : 'text-charcoal-600'}`}>
                      {feature.included ? '✓' : '—'}
                    </span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi! I'm interested in the ${pkg.name} Package (${pkg.price}). Could you share availability?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant={pkg.is_featured ? 'primary' : 'secondary'} className="w-full justify-center">
                  Book Now
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
