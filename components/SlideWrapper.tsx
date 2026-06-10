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
  duration: 0.45,
  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
};

const variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? '3%' : '-3%',
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: TRANSITION,
  },
  exit: (direction: number) => ({
    y: direction < 0 ? '3%' : '-3%',
    opacity: 0,
    transition: { ...TRANSITION, duration: 0.3 },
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
      style={{ willChange: 'transform, opacity' }}
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-theme-bg transition-colors duration-500 ${className}`}
    >
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-theme-accent/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-theme-accent-sec/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {themeColor && (
        <div className={`absolute inset-0 opacity-10 blur-[50px] bg-gradient-to-br ${themeColor} mix-blend-screen light:mix-blend-multiply light:opacity-20 pointer-events-none z-0`} />
      )}

      {children}
    </motion.div>
  );
}
