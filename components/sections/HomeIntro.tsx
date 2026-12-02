'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FootworkDivider } from '@/components/ui/FootworkDivider';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export function HomeIntro() {
  const { motto, description, pullQuote } = FALLBACK_SETTINGS;

  return (
    <section className="bg-warm text-navy py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="bg-sand/35 border border-steel/20 border-t-4 border-t-saffron p-6 sm:p-10 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                tamilSubtitle="எங்கள் நோக்கம்"
                title="Rooted in Heritage. Driven by Excellence."
                subtitle={`"${motto}"`}
                centered={false}
                className="mb-0"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-7 space-y-5 text-base sm:text-lg text-steel leading-relaxed font-sans"
            >
              {description.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="pt-4 mt-4 border-l-4 border-saffron pl-4 bg-warm/80 py-3 pr-4">
                <p className="font-serif italic text-navy text-sm sm:text-base leading-relaxed">
                  &ldquo;{pullQuote}&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <FootworkDivider className="mt-14" />
    </section>
  );
}
