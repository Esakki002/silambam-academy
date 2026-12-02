'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle, ArrowRight, ArrowLeft, MessageSquare, AlertCircle } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { admissionSchema, AdmissionFormData } from '@/lib/validators/admission';

const PROGRAMS = [
  'Beginners Foundation (All Ages - Footwork & Stances)',
  'Traditional Weapons Mastery (Staff, Sword, Spear, Surul)',
  'Combat & Tournament Fighting Squad',
  'Artistic Alangara Silambam & Demonstration Team',
];

export default function AdmissionPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      studentName: '',
      dob: '',
      gender: 'Male',
      parentName: '',
      parentPhone: '',
      parentWhatsapp: '',
      parentEmail: '',
      address: '',
      programInterest: PROGRAMS[0],
      previousExperience: '',
      medicalNotes: '',
      hearAboutUs: '',
      consentAgreed: false,
      websiteUrl: '',
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof AdmissionFormData)[] = [];
    if (step === 1) {
      fieldsToValidate = ['studentName', 'dob', 'gender'];
    } else if (step === 2) {
      fieldsToValidate = ['parentName', 'parentPhone', 'parentWhatsapp', 'parentEmail', 'address'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep((prev) => (prev + 1) as 2 | 3);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep((prev) => (prev - 1) as 1 | 2);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const onSubmit = async (data: AdmissionFormData) => {
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setSubmittedRefId(result.referenceId);
      } else {
        setSubmitError(result.message || 'Submission could not be completed. Please try again.');
      }
    } catch {
      setSubmitError('Network error connecting to academy server. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-warm min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <SectionHeader
            tamilSubtitle="மாணவர் சேர்க்கை விண்ணப்பம்"
            title="Academy Admission Form"
            subtitle="Apply to join TEAM J Silambam Academy. Submit your details below to schedule orientation and batch placement."
            centered={true}
          />
        </div>

        {/* Success View */}
        {submittedRefId ? (
          <div className="bg-sand/40 border-2 border-navy p-8 sm:p-12 text-center shadow-lg">
            <div className="w-16 h-16 bg-saffron text-navy rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy mb-2">
              Application Submitted Successfully
            </h3>
            <p className="text-steel text-sm sm:text-base max-w-lg mx-auto font-sans leading-relaxed mb-6">
              Thank you for choosing TEAM J Silambam Academy. Our coaching mentors have received your application.
            </p>

            <div className="bg-warm border border-steel/20 p-4 inline-block mb-8">
              <span className="text-xs uppercase tracking-wider text-steel font-semibold block">
                Application Reference ID
              </span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-navy">
                {submittedRefId}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={`https://wa.me/919943488114?text=${encodeURIComponent(
                  `Hello TEAM J Silambam Academy, I submitted my admission form with Reference ID: ${submittedRefId}. Please confirm batch availability.`
                )}`}
                variant="primary"
                size="lg"
                external
                className="w-full sm:w-auto"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Notify Academy on WhatsApp
              </Button>
              <Button href="/" variant="outline" size="lg" className="w-full sm:w-auto">
                Back to Home
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-sand/30 border border-steel/20 shadow-sm overflow-hidden">
            
            {/* 3-Step Progress Indicator */}
            <div className="bg-navy text-warm px-6 py-4 border-b border-steel/20">
              <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase">
                <span className={step === 1 ? 'text-saffron' : 'text-sand/70'}>
                  1. Student
                </span>
                <span className="text-steel-light">&rarr;</span>
                <span className={step === 2 ? 'text-saffron' : 'text-sand/70'}>
                  2. Parent / Guardian
                </span>
                <span className="text-steel-light">&rarr;</span>
                <span className={step === 3 ? 'text-saffron' : 'text-sand/70'}>
                  3. Training
                </span>
              </div>
              <div className="w-full bg-steel/30 h-1 mt-3">
                <div
                  className="bg-saffron h-1 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* Error banner */}
            {submitError && (
              <div className="p-4 bg-red-100 border-l-4 border-red-600 text-red-900 text-sm flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-10 space-y-6">
              
              {/* Anti-spam honeypot (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label>Website</label>
                <input {...register('websiteUrl')} type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {/* STEP 1: Student Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="font-serif text-xl font-bold text-navy border-b border-steel/15 pb-2">
                    Step 1: Student Information
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Student Full Name *
                    </label>
                    <input
                      {...register('studentName')}
                      type="text"
                      placeholder="e.g. K. Jagadeesan"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.studentName && (
                      <p className="text-xs text-red-600 mt-1">{errors.studentName.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Date of Birth *
                      </label>
                      <input
                        {...register('dob')}
                        type="date"
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {errors.dob && (
                        <p className="text-xs text-red-600 mt-1">{errors.dob.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Gender *
                      </label>
                      <select
                        {...register('gender')}
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && (
                        <p className="text-xs text-red-600 mt-1">{errors.gender.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <Button type="button" onClick={nextStep} variant="primary" size="md">
                      Next: Parent Details &rarr;
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2: Parent / Guardian Information */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="font-serif text-xl font-bold text-navy border-b border-steel/15 pb-2">
                    Step 2: Parent / Guardian Details
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      {...register('parentName')}
                      type="text"
                      placeholder="e.g. R. Govindaraj"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.parentName && (
                      <p className="text-xs text-red-600 mt-1">{errors.parentName.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        Contact Phone *
                      </label>
                      <input
                        {...register('parentPhone')}
                        type="tel"
                        placeholder="10-digit mobile number"
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {errors.parentPhone && (
                        <p className="text-xs text-red-600 mt-1">{errors.parentPhone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                        WhatsApp Number *
                      </label>
                      <input
                        {...register('parentWhatsapp')}
                        type="tel"
                        placeholder="WhatsApp contact"
                        className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                      {errors.parentWhatsapp && (
                        <p className="text-xs text-red-600 mt-1">{errors.parentWhatsapp.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      {...register('parentEmail')}
                      type="email"
                      placeholder="name@example.com"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.parentEmail && (
                      <p className="text-xs text-red-600 mt-1">{errors.parentEmail.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Residential Address *
                    </label>
                    <textarea
                      {...register('address')}
                      rows={2}
                      placeholder="Area, Street, Chennai"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-600 mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="pt-6 flex items-center justify-between">
                    <Button type="button" onClick={prevStep} variant="outline" size="md">
                      &larr; Back
                    </Button>
                    <Button type="button" onClick={nextStep} variant="primary" size="md">
                      Next: Training Choice &rarr;
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: Training Preferences & Consent */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="font-serif text-xl font-bold text-navy border-b border-steel/15 pb-2">
                    Step 3: Training &amp; Health Declaration
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Preferred Training Program *
                    </label>
                    <select
                      {...register('programInterest')}
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    >
                      {PROGRAMS.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                    {errors.programInterest && (
                      <p className="text-xs text-red-600 mt-1">{errors.programInterest.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Prior Martial Arts Experience (if any)
                    </label>
                    <input
                      {...register('previousExperience')}
                      type="text"
                      placeholder="Beginner, or years in Silambam/Karate/other"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      Medical Notes or Allergies (Optional)
                    </label>
                    <input
                      {...register('medicalNotes')}
                      type="text"
                      placeholder="Asthma, fractures, or None"
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                      How Did You Hear About TEAM J?
                    </label>
                    <input
                      {...register('hearAboutUs')}
                      type="text"
                      placeholder="Beach demonstration, friend, social media, etc."
                      className="w-full bg-warm border border-steel/30 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  {/* Consent checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        {...register('consentAgreed')}
                        type="checkbox"
                        className="mt-1 w-4 h-4 text-saffron rounded border-steel/40 focus:ring-saffron"
                      />
                      <span className="text-xs text-steel leading-relaxed">
                        I declare that all details are accurate, and agree to abide by the discipline, training rules, safety instructions, and respect for tradition upheld by TEAM J Silambam Academy.
                      </span>
                    </label>
                    {errors.consentAgreed && (
                      <p className="text-xs text-red-600 mt-1">{errors.consentAgreed.message}</p>
                    )}
                  </div>

                  <div className="pt-6 flex items-center justify-between">
                    <Button type="button" onClick={prevStep} variant="outline" size="md">
                      &larr; Back
                    </Button>
                    <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                      {submitting ? 'Submitting Application...' : 'Submit Admission Application'}
                    </Button>
                  </div>
                </div>
              )}

            </form>
          </div>
        )}

      </div>
    </div>
  );
}

