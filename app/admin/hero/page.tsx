'use client';

import React, { useState } from 'react';
import { Film, Image as ImageIcon, Video, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminHeroPage() {
  const [heroType, setHeroType] = useState<'sequence' | 'video' | 'image'>('sequence');
  const [videoUrl, setVideoUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [focalPoint, setFocalPoint] = useState<'center' | 'left' | 'right'>('center');
  const [tamilLine, setTamilLine] = useState('சிலம்பம்');
  const [heading, setHeading] = useState('TEAM J Silambam Academy');
  const [tagline, setTagline] = useState('Preserving Tradition, Developing Champions.');
  const [ctaText, setCtaText] = useState('Join the Academy');
  const [ctaLink, setCtaLink] = useState('/admission');
  const [secondaryText, setSecondaryText] = useState('Watch Performances');
  const [secondaryLink, setSecondaryLink] = useState('/gallery');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Hero Configuration</h1>
          <p className="text-xs text-steel mt-1">
            Manage the pinned scroll sequence, reveal typography, call-to-action buttons, or switch to video/image fallback.
          </p>
        </div>

        {saved && (
          <div className="flex items-center space-x-2 text-green-700 bg-green-100 px-3 py-1.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Hero settings saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Mode Selector */}
        <div className="bg-warm border border-steel/20 p-6 space-y-4 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Hero Mode
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setHeroType('sequence')}
              className={`p-4 border text-left flex items-start space-x-3 transition-colors ${
                heroType === 'sequence'
                  ? 'border-navy bg-saffron/15 ring-2 ring-saffron'
                  : 'border-steel/20 bg-sand/20 hover:border-steel'
              }`}
            >
              <Film className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy">Scroll Sequence</p>
                <p className="text-[11px] text-steel mt-1">238 frames played with GSAP scroll scrub.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setHeroType('video')}
              className={`p-4 border text-left flex items-start space-x-3 transition-colors ${
                heroType === 'video'
                  ? 'border-navy bg-saffron/15 ring-2 ring-saffron'
                  : 'border-steel/20 bg-sand/20 hover:border-steel'
              }`}
            >
              <Video className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy">Background Video</p>
                <p className="text-[11px] text-steel mt-1">Muted autoplay loop with reveal overlay.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setHeroType('image')}
              className={`p-4 border text-left flex items-start space-x-3 transition-colors ${
                heroType === 'image'
                  ? 'border-navy bg-saffron/15 ring-2 ring-saffron'
                  : 'border-steel/20 bg-sand/20 hover:border-steel'
              }`}
            >
              <ImageIcon className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy">Single Image</p>
                <p className="text-[11px] text-steel mt-1">Static photography hero canvas.</p>
              </div>
            </button>
          </div>

          {/* Conditional inputs based on mode */}
          {heroType === 'video' && (
            <div className="pt-4 border-t border-steel/15">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Hero Video URL (MP4 / WebM from R2 or CDN)
              </label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://pub-r2.teamjsilambam.com/videos/hero.mp4"
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          )}

          {heroType === 'image' && (
            <div className="pt-4 border-t border-steel/15">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Hero Single Image URL
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://pub-r2.teamjsilambam.com/images/hero.webp"
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          )}
        </div>

        {/* Mobile Framing & Focal Point */}
        <div className="bg-warm border border-steel/20 p-6 space-y-4 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Mobile Screen Focal Point
          </h3>
          <p className="text-xs text-steel">
            Controls horizontal alignment when landscape frames are cropped to portrait view on mobile phones.
          </p>
          <div className="flex items-center space-x-6">
            {(['left', 'center', 'right'] as const).map((fp) => (
              <label key={fp} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="focalPoint"
                  checked={focalPoint === fp}
                  onChange={() => setFocalPoint(fp)}
                  className="text-saffron focus:ring-saffron"
                />
                <span className="text-xs uppercase font-semibold text-navy">{fp}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sequence Reveal Text & Buttons */}
        <div className="bg-warm border border-steel/20 p-6 space-y-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Reveal Content (Appears at 92-100% Scroll)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Tamil Header Line
              </label>
              <input
                type="text"
                value={tamilLine}
                onChange={(e) => setTamilLine(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Main Heading
              </label>
              <input
                type="text"
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Primary Button Label
              </label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Primary Button Destination Link
              </label>
              <input
                type="text"
                value={ctaLink}
                onChange={(e) => setCtaLink(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Secondary Link Label
              </label>
              <input
                type="text"
                value={secondaryText}
                onChange={(e) => setSecondaryText(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Secondary Link Destination
              </label>
              <input
                type="text"
                value={secondaryLink}
                onChange={(e) => setSecondaryLink(e.target.value)}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="md">
            <Save className="w-4 h-4 mr-2" />
            Save Hero Settings
          </Button>
        </div>
      </form>
    </div>
  );
}

