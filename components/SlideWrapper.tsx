'use client';

import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SlideWrapperProps {
  children: ReactNode;
  direction?: number;
  className?: string;
  themeColor?: string;
}

const TRANSITION = {
  duration: 0.4,
  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
};

const variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? '2%' : '-2%',
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: TRANSITION,
  },
  exit: (direction: number) => ({
    y: direction < 0 ? '2%' : '-2%',
    opacity: 0,
    transition: { ...TRANSITION, duration: 0.25 },
  }),
};

export function SlideWrapper({ children, direction = 1, className = '', themeColor }: SlideWrapperProps) {
  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      style={{ willChange: 'opacity, transform' }}
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-theme-bg ${className}`}
    >
      {/* Lightweight color hint — no blur, no mix-blend */}
      {themeColor && (
        <div className={`absolute inset-0 opacity-[0.06] bg-gradient-to-br ${themeColor} pointer-events-none z-0`} />
      )}

      {children}
    </motion.div>
  );
}
