'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Weapons', href: '/weapons' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [heroNavVisible, setHeroNavVisible] = useState(!isHome);

  // Sync navbar visibility: always visible on mobile (<768px); on desktop home, visible after hero animation ends
  useEffect(() => {
    if (!isHome) {
      setHeroNavVisible(true);
      return;
    }

    const updateInitial = () => {
      if (window.innerWidth < 768) {
        setHeroNavVisible(true);
      } else {
        setHeroNavVisible(window.scrollY > window.innerHeight * 4);
      }
    };

    updateInitial();

    const handleHeroEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ visible: boolean }>;
      if (window.innerWidth < 768) {
        setHeroNavVisible(true);
      } else {
        setHeroNavVisible(Boolean(customEvent.detail?.visible));
      }
    };

    window.addEventListener('hero-navbar-visibility', handleHeroEvent);
    window.addEventListener('resize', updateInitial);
    return () => {
      window.removeEventListener('hero-navbar-visibility', handleHeroEvent);
      window.removeEventListener('resize', updateInitial);
    };
  }, [isHome]);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const visible = isOpen || heroNavVisible;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] bg-navy border-b-2 border-saffron/70 shadow-lg transition-all duration-300 ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <Image
              src="/logo.png"
              alt="TEAM J Silambam Academy"
              width={56}
              height={42}
              className="h-9 sm:h-11 w-auto object-contain"
              priority
            />
            <div className="flex flex-col items-start leading-tight">
              <span className="font-serif font-bold text-warm text-base sm:text-lg tracking-tight leading-none group-hover:text-saffron transition-colors">
                TEAM J
              </span>
              <span className="font-serif text-[11px] sm:text-xs tracking-[0.12em] uppercase text-sand opacity-90 font-semibold mt-1 whitespace-nowrap group-hover:text-saffron transition-colors">
                Silambam Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 lg:space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide transition-colors py-1 ${
                    isActive
                      ? 'text-saffron strike-underline active'
                      : 'text-warm hover:text-saffron strike-underline'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Admission CTA & Mobile Hamburger */}
          <div className="flex items-center space-x-3">
            <Button
              href="/admission"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Join Academy
            </Button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border border-white/20 bg-white/5 text-warm hover:text-saffron hover:border-saffron transition-colors focus:outline-none focus:ring-2 focus:ring-saffron"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer (sibling to header so fixed positioning is relative to viewport) */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-navy z-40 px-5 py-6 flex flex-col justify-between overflow-y-auto border-t border-white/10">
          <div className="flex flex-col space-y-2">
            <div className="pb-3 mb-2 border-b border-white/15 flex items-center justify-between">
              <span className="font-tamil text-saffron text-xs font-semibold tracking-widest uppercase">
                சிலம்பம் கலைக்கூடம்
              </span>
              <span className="text-[10px] uppercase tracking-widest text-sand/60">
                Menu
              </span>
            </div>

            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`min-h-[48px] px-4 py-3 text-lg font-serif font-semibold tracking-tight border flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-saffron/15 border-saffron text-saffron'
                      : 'bg-white/[0.03] border-white/10 text-warm hover:border-white/30'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? 'text-saffron' : 'text-sand/60'}`} />
                </Link>
              );
            })}
          </div>

          <div className="pt-6 pb-4 space-y-4 border-t border-white/15 mt-6">
            <Button
              href="/admission"
              variant="primary"
              size="lg"
              className="w-full justify-center min-h-[48px]"
            >
              Join the Academy
            </Button>
            <div className="text-center text-xs text-sand/70">
              Chennai, Tamil Nadu • +91 99434 88114
            </div>
          </div>
        </div>
      )}
    </>
  );
}
