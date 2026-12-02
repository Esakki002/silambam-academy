'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FootworkDividerProps {
  className?: string;
}

export function FootworkDivider({ className = '' }: FootworkDividerProps) {
  return (
    <div className={`w-full py-8 overflow-hidden flex items-center justify-center ${className}`}>
      <div className="w-full max-w-4xl px-6 relative">
        <div className="relative w-full h-8 flex items-center">
          {/* Main central footwork path */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="w-full h-[1px] bg-steel/30"
          />

          {/* Silambam Kaalvari Stance Step Markers */}
          <div className="absolute inset-0 flex justify-around items-center pointer-events-none px-12">
            {[0, 1, 2, 3, 4].map((idx) => {
              const isTop = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.15, ease: 'easeOut' }}
                  className={`flex flex-col items-center ${isTop ? '-translate-y-2' : 'translate-y-2'}`}
                >
                  <span className="w-2 h-2 rounded-full bg-saffron" />
                  <span className="w-[1px] h-2 bg-steel/40 border-dashed" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
