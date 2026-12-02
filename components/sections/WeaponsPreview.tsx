'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { FALLBACK_WEAPONS } from '@/lib/data/fallback';

export function WeaponsPreview() {
  // Show first 4 primary weapons in preview
  const previewWeapons = FALLBACK_WEAPONS.slice(0, 4);

  return (
    <section className="bg-warm py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeader
            tamilSubtitle="பாரம்பரிய ஆயுதங்கள்"
            title="Traditional Weapons"
            subtitle="Authentic Silambam weapons taught with disciplined form, progressive mastery, and strict safety."
            className="mb-0"
          />
          <div className="mt-6 md:mt-0">
            <Button href="/weapons" variant="outline" size="md">
              View All 10 Weapons &amp; Programs &rarr;
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewWeapons.map((weapon, idx) => (
            <motion.div
              key={weapon.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="weapon-card group relative bg-sand/30 border border-steel/20 flex flex-col justify-between overflow-hidden"
            >
              {/* Image Frame */}
              <div className="relative aspect-square w-full bg-navy/5 overflow-hidden">
                <Image
                  src={weapon.imageUrl}
                  alt={weapon.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Saffron strike line wipe on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-saffron transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>

              {/* Text content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="text-xs font-tamil text-saffron uppercase tracking-wider mb-1">
                    {weapon.tamilName || 'சிலம்பம்'}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy group-hover:text-navy/80 transition-colors">
                    {weapon.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-steel mt-2 leading-relaxed line-clamp-2">
                    {weapon.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-steel/15 flex items-center justify-between text-xs font-semibold text-navy group-hover:text-saffron transition-colors">
                  <span>Learn Technique</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Full link coverage */}
              <Link href={`/weapons#${weapon.slug}`} className="absolute inset-0 z-10" aria-label={`View details for ${weapon.name}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

