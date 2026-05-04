'use client';

import { motion } from 'motion/react';

interface SummarySlideProps {
  year: number;
  summary: string;
}

export function SummarySlide({ year, summary }: SummarySlideProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-center p-12 md:p-24 xl:px-32 text-theme-text z-10 max-w-7xl mx-auto">
      <h3 className="text-sm md:text-lg uppercase tracking-[0.3em] mb-6 md:mb-10 text-theme-faint font-bold italic">
        Year Summary — {year}
      </h3>
      <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      >
        <p className="text-3xl md:text-5xl lg:text-6xl font-serif italic leading-snug md:leading-[1.4] text-theme-text">
          {summary}
        </p>
      </motion.div>
    </div>
  );
}
