'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CountUp } from '@/components/ui/CountUp';

const FACTS = [
  {
    end: 15,
    prefix: '~',
    suffix: '',
    label: 'Years of Experience',
    sublabel: 'Dedicated practice & mentorship'
  },
  {
    end: 5000,
    prefix: '',
    suffix: '+',
    label: 'Stage Performances',
    sublabel: 'Demonstrations & public showcases'
  },
  {
    end: 1000,
    prefix: '',
    suffix: '+',
    label: 'Students Trained',
    sublabel: 'Athletes, champions & youth'
  },
  {
    end: 100,
    prefix: '',
    suffix: '%',
    label: 'Proven Medals Record',
    sublabel: 'District to international level'
  }
];

export function KeyFacts() {
  return (
    <section className="bg-sand/40 border-y border-steel/15 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FACTS.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-warm border border-steel/20 border-t-2 border-t-saffron p-6 sm:p-8 flex flex-col items-center text-center shadow-sm"
            >
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-navy tracking-tight mb-2">
                <CountUp
                  end={fact.end}
                  prefix={fact.prefix}
                  suffix={fact.suffix}
                  duration={1.8}
                />
              </div>
              <div className="text-sm font-semibold text-navy/90 tracking-wide font-sans">
                {fact.label}
              </div>
              <div className="text-xs text-steel mt-1 font-sans">
                {fact.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
