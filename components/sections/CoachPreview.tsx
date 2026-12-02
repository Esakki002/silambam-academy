'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export function CoachPreview() {
  const { coach } = FALLBACK_SETTINGS;

  return (
    <section className="bg-sand/30 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-steel/15">
      <div className="max-w-7xl mx-auto">
        <div className="bg-warm border border-steel/20 p-6 sm:p-10 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Coach Photo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden bg-navy border-2 border-navy shadow-xl">
                <Image
                  src={coach.photoUrl}
                  alt={coach.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute top-0 right-0 w-2 h-full bg-saffron" />
              </div>
              <div className="mt-4 text-center lg:text-left max-w-md mx-auto">
                <p className="font-serif font-bold text-navy text-lg">{coach.name}</p>
                <p className="text-xs text-steel tracking-wide uppercase font-medium">
                  Chief Coach &amp; Founder
                </p>
              </div>
            </motion.div>

            {/* Coach Bio & Philosophy */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <SectionHeader
                tamilSubtitle="ஆசான் அறிமுகம்"
                title="Meet the Chief Coach"
                subtitle={coach.title}
                className="mb-6"
              />

              <p className="text-base sm:text-lg text-steel leading-relaxed font-sans mb-6">
                Dr.G. Jagadeesh is a dedicated Silambam practitioner, coach, and mentor with approximately 15 years of experience in the traditional Tamil martial art of Silambam. Beginning his journey at the age of seven, he has devoted his life to learning, teaching, and promoting this valuable cultural heritage across thousands of students and 5,000+ performances.
              </p>

              <div className="border-l-4 border-saffron pl-4 py-3 my-4 bg-sand/50 pr-4">
                <p className="font-serif italic text-navy text-base sm:text-lg leading-relaxed">
                  &ldquo;{coach.philosophy}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex items-center space-x-4">
                <Button href="/about" variant="secondary" size="md">
                  Read Full Profile &amp; Credentials &rarr;
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
