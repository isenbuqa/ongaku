'use client';

import { motion } from 'motion/react';
import { EditableField } from '../EditableField';

interface SummarySlideProps {
  year: number;
  summary: string;
  isLiveEditMode?: boolean;
}

export function SummarySlide({ year, summary, isLiveEditMode }: SummarySlideProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-center p-6 md:p-12 lg:p-24 xl:px-32 text-theme-text z-10 max-w-7xl mx-auto">
      <h3 className="text-sm md:text-lg uppercase tracking-[0.3em] mb-6 md:mb-10 text-theme-faint font-bold italic">
        Yıl Özeti — {year}
      </h3>
      <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      >
        <EditableField
          tableName="yearly_summaries"
          recordId={year}
          idColumnName="year"
          columnName="summary"
          initialValue={summary}
          isLiveEditMode={isLiveEditMode}
          as="p"
          multiline
          className="text-2xl md:text-4xl lg:text-5xl font-serif italic leading-relaxed md:leading-[1.4] text-theme-text"
        />
      </motion.div>
    </div>
  );
}
