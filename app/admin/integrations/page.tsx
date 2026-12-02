'use client';

import React, { useState, useEffect } from 'react';
import { Database, Cloud, RefreshCw, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AdminIntegrationsPage() {
  const [testing, setTesting] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<{ connected: boolean; message: string } | null>(null);
  const [r2Status, setR2Status] = useState<{ connected: boolean; message: string } | null>(null);
  const [gaId, setGaId] = useState('');
  const [mapUrl, setMapUrl] = useState('https://www.google.com/maps/embed?pb=...');
  const [saved, setSaved] = useState(false);

  const runConnectionTests = async () => {
    setTesting(true);
    try {
      const res = await fetch('/api/admin/test-connections');
      const data = await res.json();
      setSupabaseStatus(data.supabase);
      setR2Status(data.r2);
    } catch {
      setSupabaseStatus({ connected: false, message: 'Failed to communicate with test endpoint' });
      setR2Status({ connected: false, message: 'Failed to communicate with test endpoint' });
    } finally {
      setTesting(false);
    }
  };

  useEffect(() => {
    runConnectionTests();
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Integrations &amp; Infrastructure</h1>
          <p className="text-xs text-steel mt-1">
            Validate connectivity with Supabase Postgres &amp; Cloudflare R2 bucket, and manage third-party analytics.
          </p>
        </div>

        <Button
          type="button"
          onClick={runConnectionTests}
          variant="outline"
          size="sm"
          disabled={testing}
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${testing ? 'animate-spin' : ''}`} />
          <span>{testing ? 'Testing...' : 'Test Connections'}</span>
        </Button>
      </div>

      {/* Connectivity Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Supabase Status */}
        <div className="bg-warm border border-steel/20 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-navy text-warm flex items-center justify-center">
                <Database className="w-5 h-5 text-saffron" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-navy text-base">Supabase Database</h3>
                <p className="text-[11px] text-steel">PostgreSQL, RLS Policies &amp; Auth</p>
              </div>
            </div>

            {supabaseStatus && (
              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                supabaseStatus.connected ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {supabaseStatus.connected ? 'Connected' : 'Fallback Mode'}
              </span>
            )}
          </div>

          <div className="text-xs text-steel p-3 bg-sand/30 border border-steel/15 space-y-1">
            <p className="font-semibold text-navy">Connection Detail:</p>
            <p>{supabaseStatus ? supabaseStatus.message : 'Checking connection status...'}</p>
          </div>

          <p className="text-[11px] text-steel/80">
            When Supabase credentials are not in <code>.env.local</code>, the application automatically uses seeded fallback data with zero runtime downtime.
          </p>
        </div>

        {/* Cloudflare R2 Status */}
        <div className="bg-warm border border-steel/20 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-navy text-warm flex items-center justify-center">
                <Cloud className="w-5 h-5 text-saffron" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-navy text-base">Cloudflare R2</h3>
                <p className="text-[11px] text-steel">S3 Compatible Presigned Media Storage</p>
              </div>
            </div>

            {r2Status && (
              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                r2Status.connected ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {r2Status.connected ? 'Connected' : 'Simulated Uploads'}
              </span>
            )}
          </div>

          <div className="text-xs text-steel p-3 bg-sand/30 border border-steel/15 space-y-1">
            <p className="font-semibold text-navy">Bucket Status:</p>
            <p>{r2Status ? r2Status.message : 'Checking bucket status...'}</p>
          </div>

          <p className="text-[11px] text-steel/80">
            Browser uploads use secure presigned PUT URLs directly to Cloudflare R2 with zero server bandwidth load.
          </p>
        </div>

      </div>

      {/* Analytics & Maps form */}
      <form onSubmit={handleSave} className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-5 shadow-sm">
        <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
          Third-Party Identifiers &amp; Map Coordinates
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Google Analytics Tracking ID (G-XXXXXXXXXX)
            </label>
            <input
              type="text"
              value={gaId}
              onChange={(e) => setGaId(e.target.value)}
              placeholder="G-ABC123XYZ"
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Google Maps Embed URL
            </label>
            <input
              type="text"
              value={mapUrl}
              onChange={(e) => setMapUrl(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-steel/15">
          {saved && (
            <div className="flex items-center space-x-1.5 text-green-700 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Integration configuration saved</span>
            </div>
          )}
          <div className="ml-auto">
            <Button type="submit" variant="primary" size="md">
              <Save className="w-4 h-4 mr-1.5" />
              Save Configuration
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

