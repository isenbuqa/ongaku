'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { SlideWrapper } from './SlideWrapper';
import { HomeSlide, DecadeOption } from './slides/HomeSlide';
import { YearIntroSlide } from './slides/YearIntroSlide';
import { SongsSlide } from './slides/SongsSlide';
import { SummarySlide } from './slides/SummarySlide';
import { ReportSlide } from './slides/ReportSlide';
import { Song, YearWrap, DecadeReport, getThemeColorForYear } from '@/lib/data';
import { supabase } from '@/lib/supabase';

type ReportSectionType = 'cover' | 'chapter' | 'section';

interface ReportSectionSlide {
  type: 'report-page';
  sectionType: ReportSectionType;
  sectionLabel?: string;
  sectionTitle: string;
  bodyLines: string[];
  sectionIndex: number;
  totalSections: number;
  decadeStart: number;
  themeColor: string;
  reportTitle: string;
}

type SlideState = 
  | { type: 'home'; themeColor?: string }
  | { type: 'year-intro'; year: number; dataIndex: number; themeColor: string }
  | { type: 'songs'; year: number; dataIndex: number; songs: Song[]; themeColor: string }
  | { type: 'summary'; year: number; dataIndex: number; summary: string; themeColor: string }
  | ReportSectionSlide;

// ── Parse markdown into sections, each heading = one slide ──────────────────
function parseMdSections(md: string): { type: ReportSectionType; label?: string; title: string; lines: string[] }[] {
  const rawLines = md.split('\n');
  const sections: { type: ReportSectionType; label?: string; title: string; lines: string[] }[] = [];
  let current: { type: ReportSectionType; label?: string; title: string; lines: string[] } | null = null;

  const flush = () => {
    if (current) {
      while (current.lines.length && !current.lines[current.lines.length - 1].trim()) current.lines.pop();
      sections.push(current);
      current = null;
    }
  };

  for (const rawLine of rawLines) {
    const line = rawLine;
    const h2 = line.match(/^## (.+)/);
    const h3 = line.match(/^### (.+)/);

    if (h2) {
      flush();
      const t = h2[1].trim();
      const m = t.match(/^(\d+\.?)\s*(.*)/);
      current = { type: 'chapter', label: m?.[1], title: m ? m[2].trim() : t, lines: [] };
    } else if (h3) {
      flush();
      const t = h3[1].trim();
      const m = t.match(/^(\d+\.\d+\.?)\s*(.*)/);
      current = { type: 'section', label: m?.[1], title: m ? m[2].trim() : t, lines: [] };
    } else {
      if (!current) current = { type: 'cover', title: '', lines: [] };
      current.lines.push(line);
    }
  }
  flush();
  return sections;
}

export function PresentationDeck({ isLiveEditMode = false }: { isLiveEditMode?: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLight, setIsLight] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [slides, setSlides] = useState<SlideState[]>([{ type: 'home' }]);
  const [allYearsData, setAllYearsData] = useState<YearWrap[]>([]);
  const [allReportsData, setAllReportsData] = useState<DecadeReport[]>([]);
  const [availableDecades, setAvailableDecades] = useState<DecadeOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isLight) {
      html.classList.add('light');
    } else {
      html.classList.remove('light');
    }
  }, [isLight]);

  useEffect(() => {
    const handleModalState = (e: any) => setIsModalOpen(e.detail.isOpen);
    window.addEventListener('modal-state', handleModalState);
    return () => window.removeEventListener('modal-state', handleModalState);
  }, []);

  // Fetch data from Supabase
  useEffect(() => {
    async function fetchData() {
      const { data: songsData, error: songsError } = await supabase
        .from('songs')
        .select('*')
        .order('release_year', { ascending: true })
        .order('rank_in_year', { ascending: true });

      const { data: summariesData } = await supabase
        .from('yearly_summaries')
        .select('*')
        .order('year', { ascending: true });

      const { data: reportsData } = await supabase
        .from('decade_reports')
        .select('*');

      if (songsData && !songsError) {
        const yearsMap = new Map<number, YearWrap>();
        const decadesSet = new Set<number>();
        
        songsData.forEach((song) => {
          const decadeStart = Math.floor(song.release_year / 10) * 10;
          decadesSet.add(decadeStart);

          if (!yearsMap.has(song.release_year)) {
            const summaryRow = summariesData?.find(s => s.year === song.release_year);
            yearsMap.set(song.release_year, {
              year: song.release_year,
              summary: summaryRow ? summaryRow.summary : "No summary available.",
              themeColor: getThemeColorForYear(song.release_year),
              songs: []
            });
          }
          const yearData = yearsMap.get(song.release_year)!;
          yearData.songs.push({
            id: song.id.toString(),
            title: song.title,
            artist: song.artist,
            imageUrl: song.cover_url || `https://picsum.photos/seed/${song.id}/400/400`,
            cover_url: song.cover_url,
            tieUp: song.tie_up_details || undefined,
            tie_up_details: song.tie_up_details,
            tie_up_category: song.tie_up_category,
            rank_in_year: song.rank_in_year,
            overall_rank: song.overall_rank,
            audioUrl: song.audio_preview_url || undefined,
            audio_preview_url: song.audio_preview_url,
            release_year: song.release_year,
            lyrics: song.lyrics,
            impact: song.impact,
          });
        });

        const sortedYears = Array.from(yearsMap.values()).sort((a, b) => a.year - b.year);
        setAllYearsData(sortedYears);

        const decades: DecadeOption[] = Array.from(decadesSet).sort().map(d => ({
          label: `${d}s`,
          startYear: d,
          endYear: d + 9
        }));
        setAvailableDecades(decades);

        if (reportsData) {
          setAllReportsData(reportsData as DecadeReport[]);
        }
      }
      setLoading(false);
    }
    
    fetchData();
  }, []);

  const handleStartExperience = (startYear: number, endYear: number, viewMode: 'report' | 'timeline' = 'timeline') => {
    const newSlides: SlideState[] = [{ type: 'home' }];
    
    if (viewMode === 'report') {
      const report = allReportsData.find(r => r.decade_start === startYear) || null;
      if (report) {
        const sections = parseMdSections(report.content_md);
        sections.forEach((sec, idx) => {
          newSlides.push({
            type: 'report-page',
            sectionType: sec.type,
            sectionLabel: sec.label,
            sectionTitle: sec.title,
            bodyLines: sec.lines,
            sectionIndex: idx,
            totalSections: sections.length,
            decadeStart: startYear,
            themeColor: getThemeColorForYear(startYear),
            reportTitle: report.title || 'Genel Rapor',
          });
        });
      }
    } else {
      const filteredYears = allYearsData.filter(y => y.year >= startYear && y.year <= endYear);
      filteredYears.forEach((yearData, index) => {
        newSlides.push({ type: 'year-intro', year: yearData.year, dataIndex: index, themeColor: yearData.themeColor });
        newSlides.push({ 
          type: 'songs', 
          year: yearData.year, 
          dataIndex: index, 
          songs: yearData.songs,
          themeColor: yearData.themeColor
        });
        newSlides.push({ 
          type: 'summary', 
          year: yearData.year, 
          dataIndex: index, 
          summary: yearData.summary,
          themeColor: yearData.themeColor
        });
      });
    }
    
    setSlides(newSlides);
    setDirection(1);
    setCurrentIndex(1); // Jump straight to the first slide of that decade
  };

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
    // Only allow keyboard nav if slides have been loaded for a decade (slides.length > 1) or on home.
    if (slides.length > 1) {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    }
  }, [nextSlide, prevSlide, slides.length]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-theme-bg flex items-center justify-center text-theme-text font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-theme-border border-t-theme-accent rounded-full animate-spin"></div>
          <p className="text-sm font-medium tracking-widest uppercase opacity-70">Veriler Yükleniyor...</p>
        </div>
      </div>
    );
  }

  const currentSlideData = slides[currentIndex];

  const handleZoneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX } = e;
    const { innerWidth } = window;
    
    if ((e.target as HTMLElement).closest('button')) return;
    if (slides.length === 1) return; // Ignore zone clicks if on Home slide without decade selected

    if (clientX > innerWidth / 2) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-theme-bg overflow-hidden select-none transition-colors duration-500 font-sans"
      onClick={handleZoneClick}
    >
      {/* Theme Toggle */}
      <button 
        className={`absolute top-6 right-6 md:top-8 md:right-8 z-50 p-3 md:p-5 rounded-full border border-theme-border text-theme-text hover:bg-theme-surface hover:border-theme-border-hover transition-all duration-300 pointer-events-auto bg-theme-bg/50 backdrop-blur-sm md:bg-transparent ${isModalOpen ? 'opacity-0 pointer-events-none translate-y-[-10px]' : 'opacity-100'}`}
        onClick={(e) => {
          e.stopPropagation();
          setIsLight(prev => !prev);
        }}
      >
        {isLight ? <Moon size={28} /> : <Sun size={28} />}
      </button>

      {/* Timeline - Only show if a decade is selected and not on Home slide */}
      {(slides.length > 1 && currentIndex !== 0) && (
        <div className={`absolute top-8 md:top-12 left-1/2 -translate-x-1/2 flex items-center gap-1.5 md:gap-2 z-50 max-w-[50vw] flex-wrap justify-center transition-all duration-300 ${isModalOpen ? 'opacity-0 pointer-events-none translate-y-[-10px]' : 'opacity-100 pointer-events-auto'}`}>
          {slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-8 md:w-12 bg-theme-accent' 
                  : 'w-2 md:w-3 bg-theme-border hover:bg-theme-accent/50'
              }`}
              aria-label={`Slayt ${idx + 1}'e git`}
            />
          ))}
        </div>
      )}

      {/* Navigation Footer - Only show if a decade is selected and not on Home slide */}
      {(slides.length > 1 && currentIndex !== 0) && (
        <footer className={`absolute bottom-0 left-0 w-full p-6 pb-8 md:p-12 md:pb-10 flex items-center justify-between z-50 transition-all duration-300 ${isModalOpen ? 'opacity-0 pointer-events-none translate-y-[10px]' : 'opacity-100 pointer-events-none'}`}>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="w-8 md:w-12 h-[2px] bg-theme-accent"></div>
            <span className="text-[10px] md:text-sm font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase opacity-60 text-theme-text">Slayt {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
          </div>
          
          <nav className="flex gap-3 md:gap-16 pointer-events-auto items-end">
            <button 
              onClick={(e) => { e.stopPropagation(); prevSlide(); }} 
              className="group flex flex-col items-center disabled:opacity-30 text-theme-text" 
              disabled={currentIndex === 0}
            >
              <div className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-theme-faint mb-3 group-hover:text-theme-text transition-colors hidden md:block">ÖNCEKİ</div>
              <div className="w-10 h-10 md:w-16 md:h-16 border border-theme-border rounded-full flex items-center justify-center group-hover:border-theme-border-hover transition-colors bg-theme-bg/50 backdrop-blur-sm md:bg-transparent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="md:w-6 md:h-6"><path d="M15 19l-7-7 7-7"/></svg>
              </div>
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); nextSlide(); }} 
              className="group flex flex-col items-center disabled:opacity-30 text-theme-text" 
              disabled={currentIndex === slides.length - 1}
            >
              <div className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-theme-accent mb-3 group-hover:text-theme-text transition-colors hidden md:block">SONRAKİ</div>
              <div className="w-10 h-10 md:w-16 md:h-16 border border-theme-accent rounded-full flex items-center justify-center bg-theme-accent/20 md:bg-theme-accent/10 group-hover:bg-theme-accent/30 transition-colors backdrop-blur-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="md:w-6 md:h-6"><path d="M9 5l7 7-7 7"/></svg>
              </div>
            </button>
          </nav>
        </footer>
      )}

      <AnimatePresence initial={false} custom={direction}>
        {currentSlideData.type === 'home' && (
          <SlideWrapper key="home" direction={direction}>
            <HomeSlide onStart={handleStartExperience} availableDecades={availableDecades} />
          </SlideWrapper>
        )}
        
        {currentSlideData.type === 'year-intro' && (
          <SlideWrapper 
            key={`intro-${currentSlideData.year}`} 
            direction={direction}
            themeColor={currentSlideData.themeColor}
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
              isLiveEditMode={isLiveEditMode}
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
              isLiveEditMode={isLiveEditMode}
            />
          </SlideWrapper>
        )}

        {currentSlideData.type === 'report-page' && (
          <SlideWrapper
            key={`rp-${currentSlideData.decadeStart}-${currentSlideData.sectionIndex}`}
            direction={direction}
            themeColor={currentSlideData.themeColor}
          >
            <ReportSlide
              sectionType={currentSlideData.sectionType}
              sectionLabel={currentSlideData.sectionLabel}
              sectionTitle={currentSlideData.sectionTitle}
              bodyLines={currentSlideData.bodyLines}
              sectionIndex={currentSlideData.sectionIndex}
              totalSections={currentSlideData.totalSections}
              reportTitle={currentSlideData.reportTitle}
              isLastSection={currentSlideData.sectionIndex === currentSlideData.totalSections - 1}
              onNavigateToTimeline={() => handleStartExperience(currentSlideData.decadeStart, currentSlideData.decadeStart + 9, 'timeline')}
              onBackToHome={() => { setSlides([{ type: 'home' }]); setCurrentIndex(0); }}
            />
          </SlideWrapper>
        )}
      </AnimatePresence>
    </div>
  );
}
