import React from 'react';
import Image from 'next/image';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FootworkDivider } from '@/components/ui/FootworkDivider';
import { AdmissionCta } from '@/components/sections/AdmissionCta';
import { FALLBACK_SETTINGS, FALLBACK_FAQS } from '@/lib/data/fallback';

export const metadata = {
  title: 'About Academy & Chief Coach | TEAM J Silambam Academy',
  description: 'Learn about TEAM J Silambam Academy, our vision, future goals, and Chief Coach Dr.G. Jagadeesh with 15+ years of traditional martial arts experience.',
};

export default function AboutPage() {
  const { description, vision, futureGoals, pullQuote, coach } = FALLBACK_SETTINGS;

  return (
    <div className="pt-28 pb-20 bg-warm">
      {/* 1. Header / Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-sand/30 border border-steel/20 border-t-4 border-t-saffron p-6 sm:p-10 lg:p-12 shadow-sm">
          <SectionHeader
            tamilSubtitle="எங்கள் மரபு & வரலாறு"
            title="About TEAM J Silambam Academy"
            subtitle="Dedicated to preserving, promoting, and teaching the traditional Tamil martial art of Tamil Nadu."
          />

          <div className="space-y-6 text-base sm:text-lg text-steel leading-relaxed font-sans max-w-4xl">
            {description.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Central Mission Pull Quote */}
          <div className="mt-10 py-6 px-6 sm:px-8 bg-warm border-l-4 border-saffron max-w-4xl">
            <p className="font-serif italic text-navy text-lg sm:text-xl leading-relaxed">
              &ldquo;{pullQuote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      <FootworkDivider />

      {/* 2. Vision and Future Goals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <div className="bg-warm border border-steel/20 p-6 sm:p-10 lg:p-12 shadow-sm">
          <SectionHeader
            tamilSubtitle="தொலைநோக்கு & எதிர்கால இலக்குகள்"
            title="Vision &amp; Future Goals"
            subtitle={vision}
          />

          {/* Present as simple numbered list, not cards (per spec) */}
          <div className="mt-8 space-y-4 max-w-4xl">
            <h3 className="font-serif font-bold text-navy uppercase tracking-wider text-xs">
              Strategic Objectives
            </h3>
            <ol className="list-decimal list-inside space-y-3.5 text-base text-steel leading-relaxed font-sans marker:text-saffron marker:font-bold">
              {futureGoals.map((goal, idx) => (
                <li key={idx} className="pl-2">
                  <span className="text-navy font-medium">{goal}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FootworkDivider />

      {/* 3. Chief Coach Profile & Credentials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <div className="bg-sand/30 border border-steel/20 p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Photo Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden bg-navy border-2 border-navy shadow-lg">
              <Image
                src={coach.photoUrl}
                alt={coach.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute top-0 right-0 w-2 h-full bg-saffron" />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-serif font-bold text-navy text-2xl">{coach.name}</h3>
              <p className="text-xs text-saffron uppercase tracking-widest font-semibold mt-1">
                Silambam Master &amp; Founder
              </p>
            </div>
          </div>

          {/* Bio & Credentials Column */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              tamilSubtitle="தலைமை பயிற்சியாளர்"
              title="Dr.G. Jagadeesh"
              subtitle={coach.title}
              className="mb-4"
            />

            <div className="space-y-4 text-steel leading-relaxed font-sans text-sm sm:text-base">
              {coach.bio.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Philosophy Pull-quote */}
            <div className="border-l-4 border-saffron pl-4 py-2 bg-sand/30 my-6">
              <p className="font-serif italic text-navy text-base leading-relaxed">
                &ldquo;{coach.philosophy}&rdquo;
              </p>
            </div>

            {/* Credentials as clean list/timeline */}
            <div className="pt-6 border-t border-steel/20">
              <h4 className="font-serif text-lg font-bold text-navy mb-4">
                Honours &amp; Professional Credentials
              </h4>
              <ul className="space-y-3 text-sm text-steel font-sans">
                {coach.credentials.map((cred, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron shrink-0 mt-2" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        </div>
      </section>

      <FootworkDivider />

      {/* 4. Academy FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <div className="bg-warm border border-steel/20 p-6 sm:p-10 lg:p-12 shadow-sm">
          <SectionHeader
            tamilSubtitle="அடிக்கடி கேட்கப்படும் கேள்விகள்"
            title="Frequently Asked Questions"
            subtitle="Answers to common questions about starting your training with TEAM J Silambam Academy."
            centered={true}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {FALLBACK_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-sand/30 border border-steel/20 border-l-4 border-l-saffron p-6 transition-colors hover:border-navy"
              >
                <h4 className="font-serif text-lg font-bold text-navy mb-2">
                  {faq.question}
                </h4>
                <p className="text-sm text-steel leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <AdmissionCta />
    </div>
  );
}

