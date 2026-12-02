'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Shield, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();

    if (!supabase) {
      // Local fallback mode when Supabase keys are not yet filled in .env.local
      if (email.length > 3 && password.length > 3) {
        document.cookie = `teamj_admin_auth=true; path=/; max-age=86400; SameSite=Lax`;
        router.push('/admin');
        return;
      } else {
        setError('Please enter an admin email and password.');
        setLoading(false);
        return;
      }
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
      } else if (data.session) {
        document.cookie = `teamj_admin_auth=true; path=/; max-age=86400; SameSite=Lax`;
        router.push('/admin');
      }
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAccess = () => {
    document.cookie = `teamj_admin_auth=true; path=/; max-age=86400; SameSite=Lax`;
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-warm border-2 border-warm/20 p-8 sm:p-10 shadow-2xl relative">
        {/* Saffron accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-saffron" />

        <div className="text-center mb-8">
          <Image
            src="/logo.png"
            alt="TEAM J Silambam Academy"
            width={110}
            height={80}
            className="h-20 w-auto object-contain mx-auto mb-4"
          />
          <h1 className="font-serif text-2xl font-bold text-navy">
            Academy Admin Portal
          </h1>
          <p className="text-xs text-steel mt-1 uppercase tracking-wider font-semibold">
            TEAM J Silambam Academy
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-100 border-l-4 border-red-600 text-red-900 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@teamjsilambam.com"
              required
              className="w-full bg-sand/30 border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              className="w-full bg-sand/30 border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </Button>
        </form>

        {/* Local Development Quick Access notice */}
        <div className="mt-8 pt-6 border-t border-steel/20 text-center">
          <p className="text-[11px] text-steel mb-3">
            Testing locally or haven&apos;t added Supabase auth keys yet?
          </p>
          <button
            onClick={handleDemoAccess}
            className="text-xs font-semibold text-navy hover:text-saffron underline flex items-center justify-center mx-auto space-x-1"
          >
            <span>Enter Admin Console (Local Demo Mode)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

