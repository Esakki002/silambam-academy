'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, Mail, MessageSquare, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { enquirySchema, EnquiryFormData } from '@/lib/validators/enquiry';
import { FALLBACK_SETTINGS } from '@/lib/data/fallback';

export default function ContactPage() {
  const { contact } = FALLBACK_SETTINGS;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: '',
      subjectHp: '',
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setSubmitted(true);
        reset();
      } else {
        setSubmitError(result.message || 'Error sending message. Please contact us on WhatsApp.');
      }
    } catch {
      setSubmitError('Network error connecting to server. Please call or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <SectionHeader
            tamilSubtitle="தொடர்பு கொள்ள"
            title="Contact &amp; Training Grounds"
            subtitle="Reach out for batch admissions, private coaching inquiries, or demonstration bookings."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Academy Details & Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-sand/30 border border-steel/20 p-8 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-navy">
                Academy Headquarters
              </h3>

              <div className="space-y-4 text-sm text-steel">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-saffron shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-navy">Training Location</p>
                    <p className="leading-relaxed mt-1">{contact.address}</p>
                    <a
                      href={contact.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-semibold text-saffron hover:underline mt-2"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-3 border-t border-steel/15">
                  <Phone className="w-5 h-5 text-saffron shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-navy">Direct Phone</p>
                    <a href={`tel:+91${contact.phone.replace(/\s+/g, '')}`} className="text-navy hover:text-saffron font-medium">
                      {contact.phoneDisplay}
                    </a>
                    <p className="text-xs text-steel/70 mt-0.5">Calls accepted 06:00 AM – 08:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-3 border-t border-steel/15">
                  <MessageSquare className="w-5 h-5 text-saffron shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-navy">WhatsApp Support</p>
                    <a
                      href={contact.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-saffron font-bold hover:underline"
                    >
                      Chat on WhatsApp (+91 {contact.whatsapp})
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-3 border-t border-steel/15">
                  <Mail className="w-5 h-5 text-saffron shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-navy">Official Email</p>
                    <a href={`mailto:${contact.email}`} className="text-navy hover:text-saffron">
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Interactive Map */}
            <div className="border border-steel/20 overflow-hidden shadow-sm aspect-[16/10] w-full bg-navy/10 relative">
              <iframe
                title="TEAM J Silambam Training Grounds Map"
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Short Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-sand/40 border border-steel/20 p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-bold text-navy mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-steel mb-6 font-sans">
                Have a question regarding age limits, competition training, or schedule? Leave us a message below.
              </p>

              {submitted ? (
                <div className="p-6 bg-warm border border-steel/20 text-center space-y-4">
                  <div className="w-12 h-12 bg-saffron text-navy rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-navy">Message Received</h4>
                  <p className="text-sm text-steel">
                    Thank you for reaching out. A coaching mentor from TEAM J will respond via WhatsApp or call shortly.
                  </p>
                  <Button type="button" onClick={() => setSubmitted(false)} variant="outline" size="sm">
                    Send Another Note
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <input {...register('subjectHp')} type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {submitError && (
                    <div className="p-3 bg-red-100 border-l-4 border-red-600 text-red-900 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      placeholder="e.g. S. Karthik"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        placeholder="10-digit number"
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Email Address *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="your@email.com"
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Your Inquiry *
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Ask about batch timings, location directions, or training programs..."
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
                    {submitting ? 'Sending Message...' : 'Send Inquiry'}
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

