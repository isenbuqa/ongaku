'use client';

import { motion } from 'motion/react';

interface HomeSlideProps {
  onStart: () => void;
}

export function HomeSlide({ onStart }: HomeSlideProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-center p-12 text-theme-text cursor-pointer select-none z-10" onClick={onStart}>
      
      {/* Decorative vertical Japanese text */}
      <div className="absolute top-0 right-12 h-full flex flex-col justify-center gap-8 opacity-20 pointer-events-none">
        <span className="text-4xl lg:text-5xl xl:text-6xl writing-vertical-rl tracking-[0.5em] font-serif">九十年代</span>
        <span className="text-4xl lg:text-5xl xl:text-6xl writing-vertical-rl tracking-[0.5em] font-serif">日本音楽</span>
      </div>

      <div className="max-w-5xl z-10 flex flex-col items-start text-left">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-sm md:text-lg uppercase tracking-[0.4em] text-theme-accent-sec font-bold mb-4">
            Volume 00
          </h2>
          <h1 className="text-7xl md:text-[8rem] lg:text-[10rem] font-serif font-black italic leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-theme-text to-theme-faint mb-8">
            J-Pop 90s<br/>Wrap
          </h1>
          <p className="text-lg md:text-2xl leading-relaxed opacity-60 max-w-3xl font-light">
            Journey through the defining decade of Japanese pop culture, music, and television.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="pt-12 md:pt-16"
        >
          <button 
            className="group relative flex items-center gap-4 md:gap-6 py-4 md:py-6 px-8 md:px-10 border border-theme-border rounded-full hover:border-theme-accent hover:bg-theme-surface transition-all text-theme-text"
          >
            <span className="uppercase text-xs md:text-sm tracking-[0.2em] font-bold opacity-80 group-hover:opacity-100 group-hover:text-theme-accent transition-colors">Start the Experience</span>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-theme-surface flex items-center justify-center group-hover:bg-theme-accent transition-colors">
              <span className="block transform group-hover:translate-x-0.5 transition-transform text-theme-text group-hover:text-white md:text-lg">→</span>
            </div>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
