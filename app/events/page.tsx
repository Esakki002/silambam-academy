import React from 'react';
import Link from 'next/link';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FootworkDivider } from '@/components/ui/FootworkDivider';
import { Button } from '@/components/ui/Button';
import { AdmissionCta } from '@/components/sections/AdmissionCta';
import { FALLBACK_EVENTS } from '@/lib/data/fallback';

export const metadata = {
  title: 'Events & Tournaments | TEAM J Silambam Academy',
  description: 'Upcoming championships, demonstrations, beach masterclasses, and past achievements of TEAM J Silambam Academy in Chennai.',
};

export default function EventsPage() {
  const upcomingEvents = FALLBACK_EVENTS.filter(e => e.isUpcoming);
  const pastEvents = FALLBACK_EVENTS.filter(e => !e.isUpcoming);

  return (
    <div className="pt-28 pb-20 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <SectionHeader
            tamilSubtitle="போட்டிகள் & பட்டறைகள்"
            title="Events &amp; Tournaments"
            subtitle="Follow our student athletes in state and national competitions, open beach demonstrations, and instructional workshops."
          />
        </div>

        {/* 1. Upcoming Events First */}
        <div className="mb-20">
          <h3 className="font-serif text-2xl font-bold text-navy mb-8 flex items-center space-x-3">
            <span className="w-2.5 h-2.5 bg-saffron rounded-full inline-block" />
            <span>Upcoming Events &amp; Trials</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map(event => (
              <div
                key={event.slug}
                className="bg-sand/30 border border-steel/20 p-6 flex flex-col justify-between group hover:border-navy transition-colors"
              >
                <div>
                  <div className="inline-block px-3 py-1 bg-navy text-warm text-xs font-semibold uppercase tracking-wider mb-4">
                    {event.category}
                  </div>
                  <h4 className="font-serif text-xl font-bold text-navy group-hover:text-saffron transition-colors leading-snug">
                    <Link href={`/events/${event.slug}`}>
                      {event.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-steel mt-3 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="mt-6 space-y-2 text-xs text-steel">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-saffron shrink-0" />
                      <span className="font-medium text-navy">{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-saffron shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-steel/15 flex items-center justify-between">
                  <Link
                    href={`/events/${event.slug}`}
                    className="text-xs font-semibold text-navy hover:text-saffron strike-underline flex items-center space-x-1"
                  >
                    <span>Full Schedule</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {event.registrationUrl && (
                    <Button
                      href={event.registrationUrl}
                      variant="primary"
                      size="sm"
                      external={event.registrationUrl.startsWith('http')}
                    >
                      Register
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <FootworkDivider />

        {/* 2. Past Events */}
        {pastEvents.length > 0 && (
          <div className="my-20">
            <h3 className="font-serif text-2xl font-bold text-navy mb-8 flex items-center space-x-3 text-steel">
              <span className="w-2.5 h-2.5 bg-steel rounded-full inline-block" />
              <span>Past Demonstrations &amp; Milestones</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pastEvents.map(event => (
                <div
                  key={event.slug}
                  className="bg-sand/20 border border-steel/15 p-6 flex flex-col justify-between group hover:border-steel transition-colors"
                >
                  <div>
                    <span className="text-xs uppercase font-semibold text-steel tracking-wider">
                      {event.category}
                    </span>
                    <h4 className="font-serif text-xl font-bold text-navy mt-1">
                      <Link href={`/events/${event.slug}`}>
                        {event.title}
                      </Link>
                    </h4>
                    <p className="text-sm text-steel mt-2 leading-relaxed">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center space-x-6 text-xs text-steel">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3.5 h-3.5 text-steel shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3.5 h-3.5 text-steel shrink-0" />
                        <span>{event.venue}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-steel/15">
                    <Link
                      href={`/events/${event.slug}`}
                      className="text-xs font-medium text-steel hover:text-navy strike-underline flex items-center space-x-1"
                    >
                      <span>Read Event Summary &rarr;</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Admission CTA */}
      <AdmissionCta />
    </div>
  );
}

