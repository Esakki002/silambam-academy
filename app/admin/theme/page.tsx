'use client';

import React, { useState } from 'react';
import { Palette, RotateCcw, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DEFAULT_THEME, ThemeTokens } from '@/lib/theme/colors';

const FONT_PAIRS = [
  'Cinzel / Inter',
  'Playfair Display / Plus Jakarta Sans',
  'Cormorant Garamond / Inter',
];

export default function AdminThemePage() {
  const [theme, setTheme] = useState<ThemeTokens>(DEFAULT_THEME);
  const [saved, setSaved] = useState(false);

  const handleColorChange = (key: keyof ThemeTokens, value: string) => {
    const updated = { ...theme, [key]: value };
    setTheme(updated);

    // Live preview: apply directly to root CSS variables in the browser
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (key === 'navy') root.style.setProperty('--color-navy', value);
      if (key === 'saffron') root.style.setProperty('--color-saffron', value);
      if (key === 'steel') root.style.setProperty('--color-steel', value);
      if (key === 'sand') root.style.setProperty('--color-sand', value);
      if (key === 'warm') root.style.setProperty('--color-warm', value);
    }
  };

  const handleReset = () => {
    setTheme(DEFAULT_THEME);
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--color-navy', DEFAULT_THEME.navy);
      root.style.setProperty('--color-saffron', DEFAULT_THEME.saffron);
      root.style.setProperty('--color-steel', DEFAULT_THEME.steel);
      root.style.setProperty('--color-sand', DEFAULT_THEME.sand);
      root.style.setProperty('--color-warm', DEFAULT_THEME.warm);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Theme &amp; Colors</h1>
          <p className="text-xs text-steel mt-1">
            &ldquo;Crimson &amp; Obsidian&rdquo; Red &amp; Black palette tokens matching the academy logo. Live changes update CSS variables instantaneously without redeployment.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button type="button" onClick={handleReset} variant="outline" size="sm">
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Reset to Defaults
          </Button>
          {saved && (
            <div className="flex items-center space-x-1.5 text-green-700 bg-green-100 px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Saved</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Color pickers */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-warm border border-steel/20 p-6 sm:p-8 space-y-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Five Core Tokens
          </h3>

          {/* Navy */}
          <div className="flex items-center justify-between p-3 bg-sand/20 border border-steel/15">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy">
                Navy (Primary)
              </span>
              <span className="text-[11px] text-steel">Navbar, headings on light, dark cards</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase font-medium">{theme.navy}</span>
              <input
                type="color"
                value={theme.navy}
                onChange={(e) => handleColorChange('navy', e.target.value)}
                className="w-10 h-10 cursor-pointer border border-steel/30 rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Saffron */}
          <div className="flex items-center justify-between p-3 bg-sand/20 border border-steel/15">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy">
                Saffron (Accent)
              </span>
              <span className="text-[11px] text-steel">CTA buttons, active links, strike underlines</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase font-medium">{theme.saffron}</span>
              <input
                type="color"
                value={theme.saffron}
                onChange={(e) => handleColorChange('saffron', e.target.value)}
                className="w-10 h-10 cursor-pointer border border-steel/30 rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Steel */}
          <div className="flex items-center justify-between p-3 bg-sand/20 border border-steel/15">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy">
                Steel (Neutral)
              </span>
              <span className="text-[11px] text-steel">Secondary body text, borders, subtle dividers</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase font-medium">{theme.steel}</span>
              <input
                type="color"
                value={theme.steel}
                onChange={(e) => handleColorChange('steel', e.target.value)}
                className="w-10 h-10 cursor-pointer border border-steel/30 rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Sand */}
          <div className="flex items-center justify-between p-3 bg-sand/20 border border-steel/15">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy">
                Sand (Surface)
              </span>
              <span className="text-[11px] text-steel">Alternate section backgrounds, weapon cards</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase font-medium">{theme.sand}</span>
              <input
                type="color"
                value={theme.sand}
                onChange={(e) => handleColorChange('sand', e.target.value)}
                className="w-10 h-10 cursor-pointer border border-steel/30 rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Warm */}
          <div className="flex items-center justify-between p-3 bg-sand/20 border border-steel/15">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy">
                Warm (Canvas)
              </span>
              <span className="text-[11px] text-steel">Main page background, text on navy</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase font-medium">{theme.warm}</span>
              <input
                type="color"
                value={theme.warm}
                onChange={(e) => handleColorChange('warm', e.target.value)}
                className="w-10 h-10 cursor-pointer border border-steel/30 rounded-none bg-transparent"
              />
            </div>
          </div>

          {/* Font Pair Selection */}
          <div className="pt-4 border-t border-steel/15">
            <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-2">
              Typography Font Pair
            </label>
            <select
              value={theme.fontPair}
              onChange={(e) => setTheme({ ...theme, fontPair: e.target.value })}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            >
              {FONT_PAIRS.map((fp) => (
                <option key={fp} value={fp}>
                  {fp}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" variant="primary" size="md">
              <Save className="w-4 h-4 mr-2" />
              Save Theme Changes
            </Button>
          </div>
        </form>

        {/* Live Preview Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-warm border border-steel/20 p-6 space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest text-navy border-b border-steel/15 pb-2">
              Live Component Preview
            </h4>

            {/* Dark Section simulation */}
            <div
              className="p-6 transition-colors duration-200"
              style={{ backgroundColor: theme.navy, color: theme.warm }}
            >
              <div className="text-xs uppercase tracking-widest font-semibold" style={{ color: theme.saffron }}>
                சிலம்பம்
              </div>
              <h3 className="font-serif text-lg font-bold mt-1" style={{ color: theme.warm }}>
                Dark Surface Element
              </h3>
              <p className="text-xs mt-2" style={{ color: theme.sand }}>
                Clean contrast with saffron CTA accents.
              </p>
              <button
                type="button"
                className="mt-4 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all"
                style={{ backgroundColor: theme.saffron, color: theme.navy }}
              >
                Action Button
              </button>
            </div>

            {/* Light Surface simulation */}
            <div
              className="p-6 border transition-colors duration-200"
              style={{ backgroundColor: theme.sand, borderColor: theme.steel + '40' }}
            >
              <h4 className="font-serif text-base font-bold" style={{ color: theme.navy }}>
                Sand Background Card
              </h4>
              <p className="text-xs mt-1" style={{ color: theme.steel }}>
                Muted secondary text on sand tone.
              </p>
              <span
                className="inline-block mt-3 text-xs font-bold underline"
                style={{ color: theme.navy }}
              >
                Strike link preview &rarr;
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

