'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Upload, Search, Copy, Check, Trash2, Film, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface MediaFile {
  id: string;
  name: string;
  url: string;
  key: string;
  size: string;
  type: 'image' | 'video';
  uploadedAt: string;
}

const INITIAL_MEDIA: MediaFile[] = [
  {
    id: 'm1',
    name: 'silambam-staff.webp',
    url: '/weapons/silambam-staff.webp',
    key: 'weapons/silambam-staff.webp',
    size: '42 KB',
    type: 'image',
    uploadedAt: 'Today',
  },
  {
    id: 'm2',
    name: 'surul-pattai.webp',
    url: '/weapons/surul-pattai.webp',
    key: 'weapons/surul-pattai.webp',
    size: '38 KB',
    type: 'image',
    uploadedAt: 'Today',
  },
  {
    id: 'm3',
    name: 'jagadeesh-placeholder.webp',
    url: '/coach/jagadeesh-placeholder.webp',
    key: 'coach/jagadeesh-placeholder.webp',
    size: '56 KB',
    type: 'image',
    uploadedAt: 'Today',
  },
  {
    id: 'm4',
    name: 'championship-cover.webp',
    url: '/events/championship-cover.webp',
    key: 'events/championship-cover.webp',
    size: '48 KB',
    type: 'image',
    uploadedAt: 'Today',
  },
];

export default function AdminMediaPage() {
  const [mediaList, setMediaList] = useState<MediaFile[]>(INITIAL_MEDIA);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadProgress(10);
    setErrorMessage(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Size check (max 100MB)
        if (file.size > 100 * 1024 * 1024) {
          throw new Error(`File ${file.name} exceeds 100MB limit.`);
        }

        // 1. Request presigned upload URL from server
        const res = await fetch('/api/admin/media/presigned', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type || 'application/octet-stream',
          }),
        });

        const data = await res.json();
        if (!data.success) throw new Error(data.message || 'Presigned URL generation failed');

        setUploadProgress(50);

        // 2. Upload to Cloudflare R2 via presigned PUT URL if active
        if (data.uploadUrl) {
          await fetch(data.uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': file.type || 'application/octet-stream' },
            body: file,
          });
        }

        setUploadProgress(90);

        // 3. Add to media list
        const isVideo = file.type.startsWith('video');
        const newMedia: MediaFile = {
          id: String(Date.now() + i),
          name: file.name,
          url: data.publicUrl || URL.createObjectURL(file),
          key: data.key,
          size: `${Math.round(file.size / 1024)} KB`,
          type: isVideo ? 'video' : 'image',
          uploadedAt: 'Just now',
        };

        setMediaList((prev) => [newMedia, ...prev]);
      }

      setUploadProgress(100);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error uploading file.');
    } finally {
      setTimeout(() => {
        setUploading(false);
        setUploadProgress(0);
      }, 500);
    }
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const deleteMedia = async (file: MediaFile) => {
    if (!confirm(`Delete ${file.name}?`)) return;

    try {
      await fetch('/api/admin/media/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: file.key }),
      });
    } catch (err) {
      console.warn('R2 delete call error:', err);
    }

    setMediaList(mediaList.filter((m) => m.id !== file.id));
  };

  const filtered = mediaList.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Media Library</h1>
          <p className="text-xs text-steel mt-1">
            Cloudflare R2 media storage for weapons, coach portraits, gallery albums, and performance videos.
          </p>
        </div>

        {/* Upload Trigger */}
        <label className="inline-flex items-center space-x-2 bg-saffron text-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-saffron/90 transition-colors">
          <Upload className="w-4 h-4" />
          <span>Upload Media to R2</span>
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Uploading progress bar */}
      {uploading && (
        <div className="bg-warm border border-steel/20 p-4 shadow-sm space-y-2">
          <div className="flex justify-between text-xs font-semibold text-navy">
            <span>Uploading to Cloudflare R2...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="w-full bg-steel/20 h-2">
            <div
              className="bg-saffron h-2 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-100 border-l-4 border-red-600 text-red-900 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex items-center space-x-4 bg-warm border border-steel/20 p-3 shadow-sm">
        <Search className="w-4 h-4 text-steel ml-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media files by name..."
          className="flex-1 bg-transparent text-sm text-navy focus:outline-none"
        />
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-warm border border-steel/20 overflow-hidden shadow-sm flex flex-col justify-between group"
          >
            <div className="relative aspect-square w-full bg-navy/10 overflow-hidden">
              {item.type === 'video' ? (
                <div className="absolute inset-0 bg-navy flex items-center justify-center text-warm">
                  <Film className="w-10 h-10 text-saffron" />
                </div>
              ) : (
                <Image
                  src={item.url}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
            </div>

            <div className="p-3.5 space-y-2">
              <p className="text-xs font-semibold text-navy truncate" title={item.name}>
                {item.name}
              </p>
              <div className="flex items-center justify-between text-[11px] text-steel">
                <span>{item.size}</span>
                <span>{item.uploadedAt}</span>
              </div>

              <div className="pt-2 border-t border-steel/15 flex items-center justify-between">
                <button
                  onClick={() => copyUrl(item.id, item.url)}
                  className="inline-flex items-center space-x-1 text-xs text-navy hover:text-saffron font-medium"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => deleteMedia(item)}
                  className="p-1 text-steel hover:text-red-600"
                  title="Delete from R2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

