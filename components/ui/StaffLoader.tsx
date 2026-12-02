'use client';

import React from 'react';

interface StaffLoaderProps {
  progress?: number;
  label?: string;
  size?: number;
}

export function StaffLoader({
  progress = 0,
  label = 'Preparing frames...',
  size = 64,
}: StaffLoaderProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="flex flex-col items-center justify-center space-y-5 px-6">
      <div
        className="relative flex items-center justify-center"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        {/* Subtle perimeter track */}
        <div className="absolute inset-0 rounded-full border border-white/15" />

        {/* Rotating Crimson Silambam Staff */}
        <div className="spinning-staff-ring absolute inset-0 flex items-center justify-center">
          <div
            className="w-full h-[2.5px] bg-saffron rounded-full relative"
            style={{
              boxShadow: '0 0 10px rgba(196, 18, 24, 0.55)',
            }}
          >
            {/* Weighted tips of the staff */}
            <span className="absolute -left-1 -top-[2.5px] w-2 h-2 rounded-full bg-saffron" />
            <span className="absolute -right-1 -top-[2.5px] w-2 h-2 rounded-full bg-saffron" />
          </div>
        </div>
      </div>

      {/* Progress bar, Label & Percentage */}
      <div className="w-44 text-center font-sans space-y-2">
        <div className="text-[11px] uppercase tracking-[0.2em] text-sand opacity-80 font-medium">
          {label}
        </div>
        <div className="w-full h-1 bg-white/15 overflow-hidden">
          <div
            className="h-full bg-saffron transition-[width] duration-150 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>
        <div className="text-sm font-bold text-saffron tabular-nums">
          {clamped}%
        </div>
      </div>
    </div>
  );
}
