'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface DecadeOption {
  label: string;
  startYear: number;
  endYear: number;
}

interface HomeSlideProps {
  onStart: (startYear: number, endYear: number, viewMode: 'report' | 'timeline') => void;
  availableDecades: DecadeOption[];
}

export function HomeSlide({ onStart, availableDecades }: HomeSlideProps) {
  const [showDecades, setShowDecades] = useState(false);
  const [selectedDecade, setSelectedDecade] = useState<DecadeOption | null>(null);

  return (
    <div className="relative w-full h-full flex flex-col justify-center p-6 md:p-12 text-theme-text z-10">
      
      {/* Decorative vertical Japanese text */}
      <div className="absolute top-0 right-8 md:right-24 h-full flex flex-col justify-center opacity-10 pointer-events-none">
        <span className="text-6xl md:text-[8rem] writing-vertical-rl tracking-[0.3em] font-serif">日本音楽</span>
      </div>

      <div className="max-w-5xl z-10 flex flex-col items-start text-left">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-sm md:text-lg uppercase tracking-[0.4em] text-theme-accent-sec font-bold mb-4">
            {!showDecades ? 'Bölüm 00' : selectedDecade ? 'MOD SEÇİN' : 'BİR DÖNEM SEÇİN'}
          </h2>
          <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-serif font-black italic leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-theme-text to-theme-faint mb-6 md:mb-8 pr-4 md:pr-8">
            J-Pop Zaman<br/>Makinesi
          </h1>
          <p className="text-lg md:text-2xl leading-relaxed opacity-60 max-w-3xl font-light">
            Japon pop kültürünü, müziğini ve televizyon tarihini tanımlayan dönemlerde bir yolculuğa çıkın.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="pt-12 md:pt-16 w-full max-w-2xl"
        >
          <AnimatePresence mode="wait">
            {!showDecades ? (
              <motion.button 
                key="start-btn"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onClick={() => setShowDecades(true)}
                className="group relative flex items-center gap-4 md:gap-6 py-4 md:py-6 px-8 md:px-10 border border-theme-border rounded-full hover:border-theme-accent hover:bg-theme-surface transition-all text-theme-text cursor-pointer"
              >
                <span className="uppercase text-xs md:text-sm tracking-[0.2em] font-bold opacity-80 group-hover:opacity-100 group-hover:text-theme-accent transition-colors">Deneyimi Başlat</span>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-theme-surface flex items-center justify-center group-hover:bg-theme-accent transition-colors">
                  <span className="block transform group-hover:translate-x-0.5 transition-transform text-theme-text group-hover:text-white md:text-lg">→</span>
                </div>
              </motion.button>
            ) : !selectedDecade ? (
              <motion.div 
                key="decades-list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col sm:flex-row flex-wrap gap-4"
              >
                {availableDecades.map((decade) => (
                  <button
                    key={decade.label}
                    onClick={() => setSelectedDecade(decade)}
                    className="group relative flex items-center justify-between gap-4 py-4 px-6 md:px-8 border border-theme-border rounded-full hover:border-theme-accent hover:bg-theme-surface transition-all text-theme-text cursor-pointer w-full sm:w-auto min-w-[200px]"
                  >
                    <span className="uppercase text-sm tracking-[0.2em] font-bold opacity-80 group-hover:opacity-100 group-hover:text-theme-accent transition-colors">{decade.label}</span>
                    <div className="w-8 h-8 rounded-full bg-theme-surface flex items-center justify-center group-hover:bg-theme-accent transition-colors">
                      <span className="block transform group-hover:translate-x-0.5 transition-transform text-theme-text group-hover:text-white">→</span>
                    </div>
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="mode-selection"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row flex-wrap gap-4"
              >
                <button
                  onClick={() => onStart(selectedDecade.startYear, selectedDecade.endYear, 'report')}
                  className="group relative flex items-center justify-between gap-4 py-4 px-6 md:px-8 border border-theme-accent rounded-full bg-theme-accent/10 hover:bg-theme-accent hover:text-white transition-all text-theme-text cursor-pointer w-full sm:w-auto min-w-[250px]"
                >
                  <span className="uppercase text-sm tracking-[0.2em] font-bold">Genel Raporu Oku</span>
                </button>
                <button
                  onClick={() => onStart(selectedDecade.startYear, selectedDecade.endYear, 'timeline')}
                  className="group relative flex items-center justify-between gap-4 py-4 px-6 md:px-8 border border-theme-border rounded-full hover:border-theme-accent hover:bg-theme-surface transition-all text-theme-text cursor-pointer w-full sm:w-auto min-w-[250px]"
                >
                  <span className="uppercase text-sm tracking-[0.2em] font-bold opacity-80 group-hover:opacity-100 group-hover:text-theme-accent transition-colors">Detaylı İncele (Şarkılar)</span>
                  <div className="w-8 h-8 rounded-full bg-theme-surface flex items-center justify-center group-hover:bg-theme-accent transition-colors">
                    <span className="block transform group-hover:translate-x-0.5 transition-transform text-theme-text group-hover:text-white">→</span>
                  </div>
                </button>
                <button
                  onClick={() => setSelectedDecade(null)}
                  className="py-4 px-6 text-sm uppercase tracking-widest text-theme-faint hover:text-theme-text transition-colors mt-2 sm:mt-0"
                >
                  Geri
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
