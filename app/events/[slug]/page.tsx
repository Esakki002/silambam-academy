import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, MapPin, ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { AdmissionCta } from '@/components/sections/AdmissionCta';
import { FALLBACK_EVENTS } from '@/lib/data/fallback';

export function generateStaticParams() {
  return FALLBACK_EVENTS.map(event => ({
    slug: event.slug,
  }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = FALLBACK_EVENTS.find(e => e.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="pt-28 pb-20 bg-warm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back Link */}
        <div className="mb-8">
          <Link
            href="/events"
            className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-steel hover:text-navy"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span>Back to All Events</span>
          </Link>
        </div>

        {/* Event Header */}
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-navy text-warm text-xs font-semibold uppercase tracking-wider mb-4">
            {event.category}
          </div>
          <SectionHeader
            tamilSubtitle="நிகழ்வு விவரங்கள்"
            title={event.title}
            subtitle={event.description}
          />
        </div>

        {/* Event Logistics Card */}
        <div className="bg-sand/40 border border-steel/20 p-6 sm:p-8 mb-12">
          <h3 className="font-serif text-lg font-bold text-navy mb-6">
            Schedule &amp; Location
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-steel">
            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy">Date &amp; Timing</p>
                <p className="mt-1">{event.date}</p>
                <p className="text-xs text-steel/70">Morning reporting: 06:30 AM</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy">Venue</p>
                <p className="mt-1">{event.venue}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(event.venue)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-medium text-saffron hover:underline mt-1"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Action button */}
          {event.isUpcoming && (
            <div className="mt-8 pt-6 border-t border-steel/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-steel">
                Participant seats are subject to category qualification.
              </div>
              <Button
                href={event.registrationUrl || 'https://wa.me/919943488114'}
                variant="primary"
                size="md"
                external
                className="w-full sm:w-auto"
              >
                Register for Event
              </Button>
            </div>
          )}
        </div>

        {/* Detailed Program Structure */}
        <div className="space-y-6 text-steel leading-relaxed font-sans mb-16">
          <h3 className="font-serif text-2xl font-bold text-navy">
            Event Overview &amp; Instructions
          </h3>
          <p>
            {event.description} TEAM J Silambam Academy student delegations participate with focused preparation under personal guidance from Chief Coach Dr.G. Jagadeesh.
          </p>
          <div className="bg-sand/20 border-l-4 border-steel p-6 space-y-3">
            <h4 className="font-serif font-bold text-navy text-sm uppercase tracking-wider">
              Important Participant Guidelines
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-steel">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-saffron shrink-0" />
                <span>Athletes must arrive in clean academy training attire with official staffs.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-saffron shrink-0" />
                <span>Weapon inspection and safety clearance conducted 30 minutes prior to call.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-saffron shrink-0" />
                <span>Certificates and medals awarded following jury evaluation.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      <AdmissionCta />
    </div>
  );
}

