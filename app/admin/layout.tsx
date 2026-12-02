'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Settings,
  Palette,
  Film,
  FileText,
  Shield,
  Image as ImageIcon,
  Calendar,
  Users,
  Cpu,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Layers,
} from 'lucide-react';

const ADMIN_NAV = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Site Settings', href: '/admin/settings', icon: Settings },
  { label: 'Theme & Colors', href: '/admin/theme', icon: Palette },
  { label: 'Hero Sequence', href: '/admin/hero', icon: Film },
  { label: 'Page Content', href: '/admin/content', icon: FileText },
  { label: 'Weapons', href: '/admin/weapons', icon: Shield },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { label: 'Gallery', href: '/admin/gallery', icon: Layers },
  { label: 'Events', href: '/admin/events', icon: Calendar },
  { label: 'Admissions', href: '/admin/admissions', icon: Users },
  { label: 'Integrations', href: '/admin/integrations', icon: Cpu },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = () => {
    document.cookie = 'teamj_admin_auth=; path=/; max-age=0; SameSite=Lax';
    router.push('/admin/login');
  };

  // If on login screen, render without admin navigation frame
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-sand/20 text-navy flex flex-col md:flex-row font-sans">
      
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-navy text-warm p-4 flex items-center justify-between border-b border-steel/30">
        <div className="flex items-center space-x-2">
          <Image src="/logo.png" alt="TEAM J" width={36} height={28} className="h-7 w-auto object-contain" />
          <span className="font-serif font-bold text-base tracking-tight">TEAM J Admin</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-warm hover:text-saffron"
          aria-label="Toggle admin menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-navy text-warm shrink-0 border-r border-steel/20 flex flex-col justify-between`}
      >
        <div>
          {/* Header */}
          <div className="p-6 border-b border-steel/20 hidden md:flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="TEAM J" width={44} height={32} className="h-8 w-auto object-contain" />
              <div>
                <h2 className="font-serif font-bold text-sm text-warm">TEAM J Academy</h2>
                <p className="text-[10px] text-saffron uppercase tracking-widest font-semibold">
                  Admin Console
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3.5 py-2.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'bg-saffron text-warm font-bold'
                      : 'text-sand/80 hover:text-warm hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-steel/20 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 text-xs text-sand/70 hover:text-saffron transition-colors"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-red-400 hover:text-red-300 transition-colors text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-6xl">
        {children}
      </main>

    </div>
  );
}

