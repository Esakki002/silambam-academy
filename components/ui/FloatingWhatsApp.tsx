'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export function FloatingWhatsApp() {
  const pathname = usePathname();

  // Hide on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <a
      href={FALLBACK_SETTINGS.contact.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TEAM J Silambam Academy on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-xl border-2 border-white/80 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.644 1.78 6.664L2.667 29.33l6.834-1.755A13.28 13.28 0 0 0 16.004 29.33C23.368 29.33 29.338 23.36 29.338 16c0-7.363-5.97-13.333-13.334-13.333Zm7.774 18.894c-.326.917-1.91 1.753-2.633 1.85-.672.09-1.522.128-2.456-.168-.566-.18-1.292-.42-2.222-.822-3.91-1.688-6.462-5.635-6.657-5.895-.195-.26-1.588-2.114-1.588-4.033 0-1.918 1.003-2.86 1.36-3.25.357-.39.78-.488 1.04-.488.26 0 .52.002.748.014.24.012.562-.091.879.67.326.78 1.106 2.698 1.204 2.893.097.195.162.422.032.682-.13.26-.195.423-.39.65-.195.228-.41.509-.585.683-.195.195-.398.407-.171.797.227.39 1.01 1.666 2.169 2.698 1.49 1.328 2.746 1.74 3.136 1.935.39.195.618.163.845-.097.228-.26.976-1.138 1.236-1.528.26-.39.52-.325.878-.195.357.13 2.276 1.073 2.666 1.268.39.195.65.293.748.455.098.163.098.943-.228 1.86Z" />
      </svg>
    </a>
  );
}

