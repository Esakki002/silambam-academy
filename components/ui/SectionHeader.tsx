'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  tamilSubtitle?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  tamilSubtitle,
  title,
  subtitle,
  centered = false,
  theme = 'light',
  className = ''
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      {tamilSubtitle && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-tamil text-saffron text-sm tracking-widest uppercase font-medium mb-2"
        >
          {tamilSubtitle}
        </motion.div>
      )}

      {/* Title with Staff-Sweep Reveal */}
      <motion.h2
        initial={{
          clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
          x: -12,
          opacity: 0.4
        }}
        whileInView={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          x: 0,
          opacity: 1
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight ${
          isDark ? 'text-warm' : 'text-navy'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`mt-4 text-base sm:text-lg max-w-2xl leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${isDark ? 'text-sand/80' : 'text-steel'}`}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Subtle saffron accent dash */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.175, 0.885, 0.32, 1.275] }}
        className={`h-0.5 w-12 bg-saffron mt-6 ${centered ? 'mx-auto' : ''}`}
      />
    </div>
  );
}

