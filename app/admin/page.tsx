'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Shield,
  Film,
  Calendar,
  Settings,
  Palette,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { FALLBACK_WEAPONS, FALLBACK_EVENTS } from '@/lib/data/fallback';

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Weapons & Training', count: FALLBACK_WEAPONS.length, icon: Shield, href: '/admin/weapons' },
    { label: 'Hero Frame Sequence', count: '238 Frames', icon: Film, href: '/admin/hero' },
    { label: 'Events & Tournaments', count: FALLBACK_EVENTS.length, icon: Calendar, href: '/admin/events' },
    { label: 'Active Admissions', count: 'Live Table', icon: Users, href: '/admin/admissions' },
  ];

  return (
    <div className="space-y-10">
      
      {/* Top Banner */}
      <div className="bg-navy text-warm p-8 border-b-4 border-saffron flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-md">
        <div>
          <span className="text-xs font-tamil text-saffron tracking-widest uppercase">
            நிர்வாகக் கட்டுப்பாட்டு அறை
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            Academy Management Dashboard
          </h1>
          <p className="text-sand/80 text-xs sm:text-sm mt-1">
            Configure site settings, theme palette, admissions, hero frames, and media library.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center space-x-2 bg-saffron text-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-saffron/90 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-warm border border-steel/20 p-6 flex items-center justify-between hover:border-navy transition-colors group shadow-sm"
            >
              <div>
                <p className="text-xs font-semibold text-steel uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="font-serif text-2xl font-bold text-navy mt-1">
                  {stat.count}
                </p>
              </div>
              <div className="w-10 h-10 bg-sand/50 text-navy rounded-full flex items-center justify-center group-hover:bg-saffron transition-colors">
                <Icon className="w-5 h-5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Core Settings */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center space-x-3 text-navy">
            <Settings className="w-5 h-5 text-saffron" />
            <h3 className="font-serif text-lg font-bold">General Configuration</h3>
          </div>
          <p className="text-xs text-steel leading-relaxed">
            Manage academy description, Chief Coach biography, phone numbers, email, physical training grounds address, and Google Maps embed parameters.
          </p>
          <div className="pt-2">
            <Link
              href="/admin/settings"
              className="text-xs font-semibold text-navy hover:text-saffron inline-flex items-center space-x-1"
            >
              <span>Edit Site Settings &rarr;</span>
            </Link>
          </div>
        </div>

        {/* Theme & Palette */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center space-x-3 text-navy">
            <Palette className="w-5 h-5 text-saffron" />
            <h3 className="font-serif text-lg font-bold">Steel &amp; Saffron Theme</h3>
          </div>
          <p className="text-xs text-steel leading-relaxed">
            Customize the five CSS variable tokens (Navy, Saffron, Steel, Sand, Warm), test live contrast previews, and apply instant site-wide branding updates.
          </p>
          <div className="pt-2">
            <Link
              href="/admin/theme"
              className="text-xs font-semibold text-navy hover:text-saffron inline-flex items-center space-x-1"
            >
              <span>Customize Colors &rarr;</span>
            </Link>
          </div>
        </div>

      </div>

      {/* System Status Banner */}
      <div className="bg-sand/40 border border-steel/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <div className="text-xs text-steel">
            <strong className="text-navy font-semibold">Hero Animation Sequence: </strong>
            238 WebP frames pre-processed and ready for desktop &amp; mobile scroll triggers.
          </div>
        </div>
        <Link
          href="/admin/hero"
          className="text-xs font-bold text-navy hover:text-saffron underline shrink-0"
        >
          Manage Hero Settings
        </Link>
      </div>

    </div>
  );
}

