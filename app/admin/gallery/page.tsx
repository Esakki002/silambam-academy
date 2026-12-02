'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Trash2, Save, CheckCircle2, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FALLBACK_GALLERY, GalleryItem } from '@/lib/data/fallback';

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(FALLBACK_GALLERY);
  const [albums, setAlbums] = useState(['Stage Performances', 'Beach Training', 'Tournaments']);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newAlbum, setNewAlbum] = useState(albums[0]);
  const [newType, setNewType] = useState<'image' | 'video'>('image');
  const [saved, setSaved] = useState(false);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;

    const newItem: GalleryItem = {
      id: `g-${Date.now()}`,
      album: newAlbum,
      title: newTitle,
      url: newUrl,
      type: newType,
    };

    setItems([newItem, ...items]);
    setNewTitle('');
    setNewUrl('');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Gallery &amp; Albums</h1>
          <p className="text-xs text-steel mt-1">
            Organise photography and video demonstration records across academy albums.
          </p>
        </div>

        {saved && (
          <div className="flex items-center space-x-2 text-green-700 bg-green-100 px-3 py-1.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Gallery updated</span>
          </div>
        )}
      </div>

      {/* Add New Item Form */}
      <form onSubmit={handleAddItem} className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-5 shadow-sm">
        <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
          Add New Photo or Video Entry
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Caption / Title *
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Sunset Staff Rotation"
              required
              className="w-full bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Album
            </label>
            <select
              value={newAlbum}
              onChange={(e) => setNewAlbum(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            >
              {albums.map((alb) => (
                <option key={alb} value={alb}>
                  {alb}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Media Type
            </label>
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as 'image' | 'video')}
              className="w-full bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            >
              <option value="image">Image (R2 / WebP)</option>
              <option value="video">Video (MP4 / YouTube)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Media URL *
            </label>
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="/gallery/... or https://..."
              required
              className="w-full bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add to Gallery
          </Button>
        </div>
      </form>

      {/* Gallery Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-warm border border-steel/20 overflow-hidden shadow-sm flex flex-col justify-between group"
          >
            <div className="relative aspect-[4/3] w-full bg-navy/10 overflow-hidden">
              <Image src={item.url} alt={item.title} fill className="object-cover" />
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-navy/80 text-warm text-[10px] font-semibold uppercase tracking-wider">
                {item.album}
              </div>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-serif font-bold text-navy">{item.title}</p>
                <p className="text-[10px] text-steel uppercase mt-0.5">{item.type}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="p-1.5 text-steel hover:text-red-600 transition-colors"
                title="Remove item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

