'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function AdmissionCta() {
  return (
    <section className="bg-navy text-warm py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-saffron" />

      <div className="max-w-7xl mx-auto">
        <div className="border border-white/15 bg-white/[0.03] p-8 sm:p-12 lg:p-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-3xl mx-auto"
          >
            <span className="font-tamil text-saffron text-sm tracking-widest uppercase font-medium block">
              மாணவர் சேர்க்கை
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-warm">
              Begin Your Silambam Journey
            </h2>
            <p className="text-sand/85 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
              Join Chennai&apos;s dedicated traditional martial arts academy. Structured training for children, youth, and adults under Chief Coach Dr.G. Jagadeesh.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/admission" variant="primary" size="lg" className="w-full sm:w-auto">
                Apply for Admission
              </Button>
              <Button
                href="https://wa.me/919943488114"
                variant="outline"
                size="lg"
                external
                className="w-full sm:w-auto border-sand/40 text-warm hover:border-warm hover:bg-white/5"
              >
                Enquire on WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
