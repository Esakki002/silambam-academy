import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export function Footer() {
  const { motto, tagline, contact } = FALLBACK_SETTINGS;

  return (
    <footer className="bg-navy text-warm border-t border-steel/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Academy Brand & Motto */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image
                src="/logo.png"
                alt="TEAM J Silambam Academy"
                width={72}
                height={52}
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-serif font-bold text-lg text-warm tracking-tight leading-none">
                  TEAM J
                </span>
                <span className="font-serif text-[10px] tracking-[0.14em] uppercase text-sand opacity-85 font-semibold mt-1">
                  Silambam Academy
                </span>
              </div>
            </div>
            <p className="text-xs font-tamil text-saffron tracking-widest uppercase">
              பாரம்பரிய சிலம்பக் கலைக்கூடம்
            </p>
            <p className="text-sm text-sand/80 font-serif italic leading-relaxed">
              &ldquo;{motto}&rdquo;
            </p>
            <p className="text-xs text-steel-light">
              {tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Academy
            </h4>
            <ul className="space-y-2.5 text-sm text-sand/80 font-sans">
              <li>
                <Link href="/about" className="hover:text-saffron transition-colors">
                  About &amp; Chief Coach
                </Link>
              </li>
              <li>
                <Link href="/weapons" className="hover:text-saffron transition-colors">
                  Weapons &amp; Training
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-saffron transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-saffron transition-colors">
                  Tournaments &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-saffron transition-colors font-medium text-warm">
                  Student Admission
                </Link>
              </li>
            </ul>
          </div>

          {/* Training Ground & Location */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Training Grounds
            </h4>
            <div className="flex items-start space-x-3 text-sm text-sand/80">
              <MapPin className="w-4 h-4 text-saffron shrink-0 mt-1" />
              <p className="leading-relaxed">
                {contact.address}
              </p>
            </div>
            <div>
              <a
                href={contact.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-medium text-saffron hover:underline"
              >
                <span>Get Google Maps Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>
          </div>

          {/* Direct Communication */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Contact &amp; Enquiry
            </h4>
            <div className="space-y-3 text-sm text-sand/80">
              <a
                href={`tel:+91${contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center space-x-3 hover:text-saffron transition-colors"
              >
                <Phone className="w-4 h-4 text-saffron shrink-0" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <a
                href={contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-saffron transition-colors text-saffron font-medium"
              >
                <MessageSquare className="w-4 h-4 text-saffron shrink-0" />
                <span>WhatsApp Message</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center space-x-3 hover:text-saffron transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-saffron shrink-0" />
                <span>{contact.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-steel/20 flex flex-col sm:flex-row items-center justify-between text-xs text-steel-light space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} TEAM J Silambam Academy. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/contact" className="hover:text-warm transition-colors">
              Contact Us
            </Link>
            <Link href="/admin/login" className="hover:text-warm transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

