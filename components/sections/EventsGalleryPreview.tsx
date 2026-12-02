'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { FALLBACK_EVENTS, FALLBACK_GALLERY } from '@/lib/data/fallback';

export function EventsGalleryPreview() {
  const latestEvents = FALLBACK_EVENTS.filter(e => e.isUpcoming).slice(0, 3);
  const galleryPhotos = FALLBACK_GALLERY.slice(0, 4);

  return (
    <section className="bg-warm py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Events Block */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <SectionHeader
              tamilSubtitle="நிகழ்வுகள் & போட்டிகள்"
              title="Upcoming Events"
              subtitle="Tournaments, beach masterclasses, and talent identification trials."
              className="mb-0"
            />
            <div className="mt-4 md:mt-0">
              <Button href="/events" variant="outline" size="sm">
                View All Events &rarr;
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestEvents.map((event, idx) => (
              <motion.div
                key={event.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-sand/30 border border-steel/20 p-6 flex flex-col justify-between group hover:border-navy transition-colors"
              >
                <div>
                  <div className="inline-block px-2.5 py-1 bg-navy text-warm text-[10px] font-semibold uppercase tracking-wider mb-4">
                    {event.category}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy group-hover:text-saffron transition-colors leading-snug">
                    <Link href={`/events/${event.slug}`}>
                      {event.title}
                    </Link>
                  </h3>
                  <div className="mt-4 space-y-2 text-xs text-steel">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-saffron shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-saffron shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-steel/15 flex items-center justify-between">
                  <Link
                    href={`/events/${event.slug}`}
                    className="text-xs font-semibold text-navy hover:text-saffron strike-underline flex items-center space-x-1"
                  >
                    <span>Event Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {event.registrationUrl && (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-saffron hover:underline"
                    >
                      Register
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gallery Preview Block */}
        <div className="pt-8 border-t border-steel/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="text-xs font-tamil text-saffron tracking-widest uppercase font-medium">
                களப் புகைப்படங்கள்
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy mt-1">
                Academy in Action
              </h3>
            </div>
            <div className="mt-4 md:mt-0">
              <Button href="/gallery" variant="ghost" size="sm">
                Explore Full Gallery &rarr;
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative aspect-square overflow-hidden bg-navy group border border-steel/20"
              >
                <Image
                  src={photo.url}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                  <span className="text-[10px] text-saffron uppercase font-medium tracking-wider">
                    {photo.album}
                  </span>
                  <p className="text-xs text-warm font-serif line-clamp-1 mt-0.5">
                    {photo.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

