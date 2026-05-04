'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { SlideWrapper } from './SlideWrapper';
import { HomeSlide } from './slides/HomeSlide';
import { YearIntroSlide } from './slides/YearIntroSlide';
import { SongsSlide } from './slides/SongsSlide';
import { SummarySlide } from './slides/SummarySlide';
import { jpop90sData, Song } from '@/lib/data';

type SlideState = 
  | { type: 'home' }
  | { type: 'year-intro'; year: number; dataIndex: number }
  | { type: 'songs'; year: number; dataIndex: number; songs: Song[]; themeColor: string }
  | { type: 'summary'; year: number; dataIndex: number; summary: string; themeColor: string };

export function PresentationDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (isLight) {
      html.classList.add('light');
    } else {
      html.classList.remove('light');
    }
  }, [isLight]);

  // Flatten the data into a linear sequence of slides
  const slides: SlideState[] = [{ type: 'home' }];
  
  jpop90sData.forEach((yearData, index) => {
    slides.push({ type: 'year-intro', year: yearData.year, dataIndex: index });
    slides.push({ 
      type: 'songs', 
      year: yearData.year, 
      dataIndex: index, 
      songs: yearData.songs,
      themeColor: yearData.themeColor
    });
    slides.push({ 
      type: 'summary', 
      year: yearData.year, 
      dataIndex: index, 
      summary: yearData.summary,
      themeColor: yearData.themeColor
    });
  });

  const nextSlide = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, slides.length]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  }, [nextSlide, prevSlide]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const currentSlideData = slides[currentIndex];

  // Helper for click zones
  const handleZoneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If clicked on right half, go next. If left half, go prev.
    const { clientX } = e;
    const { innerWidth } = window;
    
    // Don't trigger if clicking within specific interactive elements if any (buttons)
    if ((e.target as HTMLElement).closest('button')) return;

    if (clientX > innerWidth / 2) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-theme-bg overflow-hidden select-none transition-colors duration-500"
      onClick={handleZoneClick}
    >
      {/* Theme Toggle */}
      <button 
        className="absolute top-8 right-8 z-50 p-4 md:p-5 rounded-full border border-theme-border text-theme-text hover:bg-theme-surface hover:border-theme-border-hover transition-colors pointer-events-auto"
        onClick={(e) => {
          e.stopPropagation();
          setIsLight(prev => !prev);
        }}
      >
        {isLight ? <Moon size={28} /> : <Sun size={28} />}
      </button>

      {/* Navigation Footer */}
      <footer className="absolute bottom-0 left-0 w-full p-8 md:p-12 md:pb-10 flex items-center justify-between z-50 pointer-events-none">
        <div className="flex items-center gap-6">
          <div className="w-12 h-[2px] bg-theme-accent"></div>
          <span className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase opacity-60 text-theme-text">Slide {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        </div>
        
        <nav className="flex gap-6 md:gap-16 pointer-events-auto items-end">
          <button 
            onClick={(e) => { e.stopPropagation(); prevSlide(); }} 
            className="group flex flex-col items-center disabled:opacity-30 text-theme-text" 
            disabled={currentIndex === 0}
          >
            <div className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-theme-faint mb-3 group-hover:text-theme-text transition-colors hidden md:block">Previous</div>
            <div className="w-12 h-12 md:w-16 md:h-16 border border-theme-border rounded-full flex items-center justify-center group-hover:border-theme-border-hover transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 19l-7-7 7-7"/></svg>
            </div>
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); nextSlide(); }} 
            className="group flex flex-col items-center disabled:opacity-30 text-theme-text" 
            disabled={currentIndex === slides.length - 1}
          >
            <div className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-theme-accent mb-3 group-hover:text-theme-text transition-colors hidden md:block">Next</div>
            <div className="w-12 h-12 md:w-16 md:h-16 border border-theme-accent rounded-full flex items-center justify-center bg-theme-accent/10 group-hover:bg-theme-accent/30 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7"/></svg>
            </div>
          </button>
        </nav>
      </footer>

      <AnimatePresence initial={false} custom={direction}>
        {currentSlideData.type === 'home' && (
          <SlideWrapper key="home" direction={direction}>
            <HomeSlide onStart={() => nextSlide()} />
          </SlideWrapper>
        )}
        
        {currentSlideData.type === 'year-intro' && (
          <SlideWrapper 
            key={`intro-${currentSlideData.year}`} 
            direction={direction}
            themeColor={jpop90sData[currentSlideData.dataIndex].themeColor}
          >
            <YearIntroSlide year={currentSlideData.year} />
          </SlideWrapper>
        )}

        {currentSlideData.type === 'songs' && (
          <SlideWrapper 
            key={`songs-${currentSlideData.year}`} 
            direction={direction}
            themeColor={currentSlideData.themeColor}
          >
            <SongsSlide 
              year={currentSlideData.year} 
              songs={currentSlideData.songs} 
              themeColor={currentSlideData.themeColor} 
            />
          </SlideWrapper>
        )}

        {currentSlideData.type === 'summary' && (
          <SlideWrapper 
            key={`summary-${currentSlideData.year}`} 
            direction={direction}
            themeColor={currentSlideData.themeColor}
          >
            <SummarySlide 
              year={currentSlideData.year} 
              summary={currentSlideData.summary} 
            />
          </SlideWrapper>
        )}
      </AnimatePresence>
      

    </div>
  );
}
