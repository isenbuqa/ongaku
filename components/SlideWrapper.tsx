'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SlideWrapperProps {
  children: ReactNode;
  direction?: number;
  className?: string;
  themeColor?: string;
}

const variants = {
  enter: (direction: number) => {
    return {
      y: direction > 0 ? '5%' : '-5%',
      opacity: 0,
      scale: 0.98,
      filter: 'blur(8px)',
    };
  },
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
  exit: (direction: number) => {
    return {
      y: direction < 0 ? '5%' : '-5%',
      opacity: 0,
      scale: 1.02,
      filter: 'blur(8px)',
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    };
  },
};

export function SlideWrapper({ children, direction = 1, className = '', themeColor }: SlideWrapperProps) {
  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-theme-bg transition-colors duration-500 ${className}`}
    >
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-theme-accent/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-theme-accent-sec/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {themeColor && (
        <div className={`absolute inset-0 opacity-10 blur-[50px] bg-gradient-to-br ${themeColor} mix-blend-screen light:mix-blend-multiply light:opacity-20 pointer-events-none z-0`} />
      )}

      {children}
    </motion.div>
  );
}
