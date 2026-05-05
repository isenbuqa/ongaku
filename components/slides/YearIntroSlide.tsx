'use client';

import { motion } from 'motion/react';

interface YearIntroSlideProps {
  year: number;
}

export function YearIntroSlide({ year }: YearIntroSlideProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-center p-6 md:p-12 text-theme-text z-10">
      <div className="relative z-10 flex flex-col items-start text-left">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-sm md:text-lg uppercase tracking-[0.4em] text-theme-accent-sec font-bold mb-4 md:mb-8">
            Giriş Yapılıyor
          </h2>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-7xl sm:text-8xl md:text-[14rem] lg:text-[18rem] font-black font-serif italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-br from-theme-text to-theme-faint pr-4 md:pr-8">
            {year}
          </h1>
        </motion.div>

        <motion.div
           initial={{ scaleX: 0 }}
           animate={{ scaleX: 1 }}
           transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
           className="w-16 md:w-32 h-[3px] md:h-[4px] bg-theme-accent mt-8 md:mt-12 mb-8 md:mb-12 origin-left"
        />

        <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.6 }}
           className="text-xl md:text-3xl font-light leading-relaxed opacity-60 max-w-xl text-theme-text"
        >
          Bu dönemi tanımlayan sesler ve kültür. Yolculuğa devam etmek için ileriye basın.
        </motion.p>
      </div>
    </div>
  );
}
