'use client';

import React, { useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    name: FALLBACK_SETTINGS.name,
    tagline: FALLBACK_SETTINGS.tagline,
    motto: FALLBACK_SETTINGS.motto,
    email: FALLBACK_SETTINGS.contact.email,
    phone: FALLBACK_SETTINGS.contact.phone,
    whatsapp: FALLBACK_SETTINGS.contact.whatsapp,
    address: FALLBACK_SETTINGS.contact.address,
    mapEmbedUrl: FALLBACK_SETTINGS.contact.mapEmbedUrl,
    mapDirectionsUrl: FALLBACK_SETTINGS.contact.mapDirectionsUrl,
    instagram: FALLBACK_SETTINGS.contact.instagram,
    youtube: FALLBACK_SETTINGS.contact.youtube,
    metaTitle: 'TEAM J Silambam Academy | Traditional Tamil Martial Arts in Chennai',
    metaDescription: 'Premier Silambam academy in Chennai led by Chief Coach Dr.G. Jagadeesh.',
  });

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
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Site Settings</h1>
          <p className="text-xs text-steel mt-1">
            Global academy brand information, contact coordinates, social channels, and search metadata.
          </p>
        </div>

        {saved && (
          <div className="flex items-center space-x-2 text-green-700 bg-green-100 px-3 py-1.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings saved successfully</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-6 shadow-sm">
        
        {/* Brand identity */}
        <div>
          <h3 className="font-serif text-lg font-bold text-navy mb-4 border-b border-steel/15 pb-2">
            Brand Identity
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Academy Name
              </label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Academy Motto
              </label>
              <input
                type="text"
                value={settings.motto}
                onChange={(e) => setSettings({ ...settings, motto: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>
        </div>

        {/* Contact Coordinates */}
        <div className="pt-4">
          <h3 className="font-serif text-lg font-bold text-navy mb-4 border-b border-steel/15 pb-2">
            Contact &amp; Training Ground Location
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Phone
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                WhatsApp
              </label>
              <input
                type="text"
                value={settings.whatsapp}
                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Training Address
              </label>
              <textarea
                rows={2}
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Google Maps Embed URL
              </label>
              <input
                type="text"
                value={settings.mapEmbedUrl}
                onChange={(e) => setSettings({ ...settings, mapEmbedUrl: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Google Maps Directions URL
              </label>
              <input
                type="text"
                value={settings.mapDirectionsUrl}
                onChange={(e) => setSettings({ ...settings, mapDirectionsUrl: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>
        </div>

        {/* SEO Metadata */}
        <div className="pt-4">
          <h3 className="font-serif text-lg font-bold text-navy mb-4 border-b border-steel/15 pb-2">
            Search Engine Optimisation (SEO)
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Meta Title
              </label>
              <input
                type="text"
                value={settings.metaTitle}
                onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Meta Description
              </label>
              <textarea
                rows={2}
                value={settings.metaDescription}
                onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
                className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-steel/20 flex justify-end">
          <Button type="submit" variant="primary" size="md">
            <Save className="w-4 h-4 mr-2" />
            Save Site Settings
          </Button>
        </div>
      </form>
    </div>
  );
}

