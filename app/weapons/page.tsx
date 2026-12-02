'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ArrowRight, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FootworkDivider } from '@/components/ui/FootworkDivider';
import { Button } from '@/components/ui/Button';
import { AdmissionCta } from '@/components/sections/AdmissionCta';
import { FALLBACK_WEAPONS, FALLBACK_SETTINGS, WeaponItem } from '@/lib/data/fallback';

export default function WeaponsPage() {
  const primaryWeapons = FALLBACK_WEAPONS.filter(w => w.category === 'weapon');
  const specialisedTraining = FALLBACK_WEAPONS.filter(w => w.category === 'specialised');
  const [selectedWeapon, setSelectedWeapon] = useState<WeaponItem | null>(null);

  useEffect(() => {
    if (!selectedWeapon) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWeapon(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedWeapon]);

  return (
    <div className="pt-28 pb-20 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <SectionHeader
            tamilSubtitle="சிலம்ப ஆயுத வரிசை"
            title="Traditional Weapons Mastery"
            subtitle="Explore the weapons of ancient Tamil martial lineage, taught with historical integrity, progressive drills, and unyielding safety standards."
          />
        </div>

        {/* 1. Primary Weapons (2-column grid on desktop, single on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {primaryWeapons.map((weapon, idx) => (
            <div
              key={weapon.slug}
              id={weapon.slug}
              onClick={() => setSelectedWeapon(weapon)}
              className="scroll-mt-24 group cursor-pointer bg-sand/30 border border-steel/20 hover:border-navy transition-all duration-300 flex flex-col sm:flex-row overflow-hidden"
            >
              {/* Weapon Image Frame */}
              <div className="relative w-full sm:w-56 sm:min-w-[224px] aspect-square bg-navy/5 overflow-hidden">
                <Image
                  src={weapon.imageUrl}
                  alt={weapon.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 250px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-navy/90 text-warm text-[10px] font-mono px-2 py-0.5 font-bold">
                  0{idx + 1}
                </div>
              </div>

              {/* Weapon Info */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="text-xs font-tamil text-saffron uppercase tracking-wider mb-1">
                    {weapon.tamilName}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy group-hover:text-saffron transition-colors">
                    {weapon.name}
                  </h3>
                  <p className="text-sm text-steel mt-3 leading-relaxed">
                    {weapon.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-steel/15 flex items-center text-xs font-semibold text-navy group-hover:text-saffron transition-colors">
                  <span>View Weapon Study</span>
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <FootworkDivider />

        {/* 2. Specialised Training (simple 3-item list below weapons) */}
        <div className="max-w-4xl mx-auto my-20">
          <SectionHeader
            tamilSubtitle="சிறப்புப் பயிற்சிகள்"
            title="Specialised Training Disciplines"
            subtitle="Advanced applications that blend tactical reaction, theatrical grace, and combat distance timing."
          />

          <div className="mt-8 space-y-6">
            {specialisedTraining.map((item, idx) => (
              <div
                key={item.slug}
                className="p-6 sm:p-8 bg-sand/40 border-l-4 border-saffron flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-tamil text-steel tracking-wider">
                    {item.tamilName}
                  </div>
                  <h4 className="font-serif text-xl font-bold text-navy">
                    {idx + 1}. {item.name}
                  </h4>
                  <p className="text-sm text-steel leading-relaxed font-sans max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Closing Safety Note */}
          <div className="mt-12 p-6 bg-navy text-warm flex items-start space-x-4 border-t-2 border-saffron">
            <ShieldCheck className="w-6 h-6 text-saffron shrink-0 mt-0.5" />
            <p className="text-sm text-sand/90 leading-relaxed font-sans">
              <strong className="text-warm font-semibold">Training Philosophy &amp; Safety: </strong>
              {FALLBACK_SETTINGS.weaponsClosingNote}
            </p>
          </div>
        </div>

      </div>

      {/* Weapon Detail Modal */}
      {selectedWeapon && (
        <div
          className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedWeapon(null)}
        >
          <div
            className="bg-warm text-navy max-w-2xl w-full border-2 border-navy overflow-hidden relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedWeapon(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-navy text-warm hover:bg-saffron hover:text-navy transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video w-full bg-navy">
              <Image
                src={selectedWeapon.imageUrl}
                alt={selectedWeapon.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent flex items-end p-6">
                <div>
                  <span className="text-xs font-tamil text-saffron tracking-widest uppercase">
                    {selectedWeapon.tamilName}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-warm">
                    {selectedWeapon.name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-base text-steel leading-relaxed font-sans">
                {selectedWeapon.description}
              </p>
              <p className="text-xs text-steel/80 italic">
                Instruction covers footwork stances (Kaalvari), defensive blocks, angular strikes, and recovery timing.
              </p>

              <div className="pt-6 border-t border-steel/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Button href="/admission" variant="primary" size="md" className="w-full sm:w-auto">
                  Enrol for Weapon Training
                </Button>
                <button
                  onClick={() => setSelectedWeapon(null)}
                  className="text-xs text-steel hover:text-navy underline"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admission CTA */}
      <AdmissionCta />
    </div>
  );
}

