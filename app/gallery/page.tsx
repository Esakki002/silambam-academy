'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AdmissionCta } from '@/components/sections/AdmissionCta';
import { FALLBACK_GALLERY } from '@/lib/data/fallback';

const ALBUMS = ['All', 'Stage Performances', 'Beach Training', 'Tournaments'];

export default function GalleryPage() {
  const [selectedAlbum, setSelectedAlbum] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = selectedAlbum === 'All'
    ? FALLBACK_GALLERY
    : FALLBACK_GALLERY.filter(item => item.album.toLowerCase() === selectedAlbum.toLowerCase());

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
  }, [filteredItems.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, showNext, showPrev]);

  return (
    <div className="pt-28 pb-20 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <SectionHeader
            tamilSubtitle="புகைப்பட & காணொளித் தொகுப்பு"
            title="Academy Gallery"
            subtitle="Moments captured from over 5,000 stage demonstrations, sunrise beach conditioning, and competitive championships."
          />
        </div>

        {/* Album Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-steel/20 pb-4">
          {ALBUMS.map(album => (
            <button
              key={album}
              onClick={() => {
                setSelectedAlbum(album);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                selectedAlbum === album
                  ? 'bg-navy text-warm border border-navy'
                  : 'bg-sand/30 text-steel hover:text-navy hover:bg-sand/60 border border-steel/20'
              }`}
            >
              {album}
            </button>
          ))}
        </div>

        {/* Grid of photos/videos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group cursor-pointer bg-sand/30 border border-steel/20 overflow-hidden relative"
            >
              <div className="relative aspect-[4/3] w-full bg-navy">
                <Image
                  src={item.url}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/30">
                    <div className="w-12 h-12 bg-saffron text-navy rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-[10px] text-saffron uppercase tracking-widest font-semibold">
                    {item.album}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-warm mt-1">
                    {item.title}
                  </h4>
                </div>
              </div>

              <div className="p-4 sm:hidden bg-sand/40 border-t border-steel/10">
                <span className="text-[10px] text-saffron uppercase font-semibold">
                  {item.album}
                </span>
                <p className="text-sm font-serif font-bold text-navy truncate">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {currentItem && (
        <div
          className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 z-20 p-2 text-warm/80 hover:text-saffron focus:outline-none"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Prev button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 sm:left-8 z-20 p-2 text-warm/80 hover:text-saffron focus:outline-none"
            aria-label="Previous item"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 sm:right-8 z-20 p-2 text-warm/80 hover:text-saffron focus:outline-none"
            aria-label="Next item"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Lightbox Media Container */}
          <div
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[16/10] max-h-[70vh] bg-black overflow-hidden border border-steel/30 shadow-2xl">
              {currentItem.type === 'video' ? (
                <video
                  src={currentItem.url}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              ) : (
                <Image
                  src={currentItem.url}
                  alt={currentItem.title}
                  fill
                  className="object-contain"
                />
              )}
            </div>

            <div className="mt-4 text-center">
              <span className="text-xs uppercase font-semibold tracking-widest text-saffron">
                {currentItem.album}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-warm mt-1">
                {currentItem.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* Admission CTA */}
      <AdmissionCta />
    </div>
  );
}

