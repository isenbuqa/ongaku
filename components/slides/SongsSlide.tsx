'use client';

import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { Song } from '@/lib/data';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause, X } from 'lucide-react';

function CoverImage({ src, alt, isLarge = false }: { src: string, alt: string, isLarge?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-theme-surface">
          <div className={`border-2 border-theme-border border-t-theme-accent rounded-full animate-spin ${isLarge ? 'w-8 h-8' : 'w-4 h-4'}`} />
        </div>
      )}
      <Image 
        src={src} 
        alt={alt}
        fill
        className={`object-cover transition-opacity duration-500 ${loaded ? (isLarge ? 'opacity-100' : 'opacity-80 group-hover:opacity-100') : 'opacity-0'}`}
        sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50px, 80px"}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}

interface SongsSlideProps {
  year: number;
  songs: Song[];
  themeColor: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    }
  }
};

const itemVariants = {
  hidden: { y: 40, opacity: 0, scale: 0.95 },
  show: { 
    y: 0, 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  }
};

export function SongsSlide({ year, songs, themeColor }: SongsSlideProps) {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'lyrics'>('info');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Cleanup audio on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleCardClick = (song: Song, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSong(song);
    setActiveTab('info');
    // Pause any currently playing audio when opening a new modal (if it was somehow playing)
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setIsPlaying(false);
    }
  };

  const closeModal = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
    setSelectedSong(null);
    setActiveTab('info');
  };

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current) {
        const newAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
        newAudio.volume = 0.5;
        newAudio.ontimeupdate = () => {
          if (newAudio.currentTime >= 10) {
             newAudio.pause();
             setIsPlaying(false);
             // reset time so it can be replayed from start
             newAudio.currentTime = 0;
          }
        };
        newAudio.onended = () => setIsPlaying(false);
        audioRef.current = newAudio;
      }
      audioRef.current.play().catch(err => console.error('Audio playback failed:', err));
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col p-12 xl:px-24 text-theme-text justify-center z-10 mx-auto max-w-7xl">
      
      <div className="mb-8 md:mb-12 shrink-0">
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm md:text-lg uppercase tracking-[0.3em] text-theme-accent font-bold"
        >
          Top 5 Singles of {year}
        </motion.h3>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex-1 flex flex-col space-y-4 md:space-y-6 w-full"
      >
        {songs.map((song, index) => {
          return (
            <motion.div 
              key={song.id} 
              variants={itemVariants}
              onClick={(e) => handleCardClick(song, e)}
              className="flex items-center group border-b border-theme-border pb-6 pt-4 cursor-pointer transition-all px-4 -mx-4 rounded-lg hover:bg-theme-surface"
            >
              <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center font-serif italic text-3xl md:text-4xl text-theme-faint group-hover:text-theme-accent transition-colors shrink-0">
                0{index + 1}
              </div>
              
              {/* Preserved Image */}
              <div className="relative w-16 h-16 md:w-24 md:h-24 ml-4 md:ml-6 shrink-0 rounded-lg overflow-hidden transition-all bg-theme-surface">
                <CoverImage 
                  src={song.imageUrl} 
                  alt={song.title}
                />
              </div>

              <div className="flex-1 ml-6 md:ml-8 flex flex-col justify-center">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2 md:mb-3">
                  <h4 className="text-2xl md:text-4xl font-medium tracking-tight group-hover:text-theme-text transition-colors">
                    {song.title}
                  </h4>
                  <span className="text-sm md:text-xl opacity-60 font-mono mt-2 md:mt-0 font-medium">
                    {song.artist}
                  </span>
                </div>
                
                <p className="text-xs md:text-sm uppercase tracking-wider text-theme-accent-sec opacity-80 mt-1 md:mt-0 font-bold">
                  Tie-up: {song.tieUp || 'Oricon Hit'}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Modal for Song Details */}
      <AnimatePresence>
        {selectedSong && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => closeModal(e)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4 md:p-12 cursor-default"
          >
            <motion.div
              initial={{ y: 50, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent clicking modal content from closing
              className="relative w-full max-w-6xl bg-theme-bg border border-theme-border rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={(e) => closeModal(e)}
                className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-theme-overlay text-theme-faint hover:text-theme-text hover:bg-theme-overlay transition-all border border-transparent hover:border-theme-border-hover shadow-lg"
              >
                <X size={24} />
              </button>

              {/* Large Cover Art area */}
              <div className="relative w-full md:w-1/2 min-h-[400px] md:min-h-[600px] bg-theme-surface">
                <CoverImage 
                  src={selectedSong.imageUrl} 
                  alt={selectedSong.title}
                  isLarge={true}
                />
                
                {/* Playback Overlay Cover */}
                <div className="absolute inset-0 bg-gradient-to-t from-theme-bg via-theme-bg/20 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                  <button
                    onClick={handlePlayToggle}
                    className="flex items-center gap-3 bg-theme-accent text-white px-8 py-4 rounded-full hover:bg-theme-surface-hover hover:text-theme-accent transition-colors shadow-2xl"
                  >
                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                    <span className="font-bold uppercase tracking-wider text-sm md:text-base">
                      {isPlaying ? 'Pause Preview' : 'Play Preview'}
                    </span>
                  </button>
                  
                  {isPlaying && (
                    <div className="flex gap-1.5 h-8 items-end pointer-events-none">
                       <motion.div animate={{ height: ["6px", "24px", "6px"] }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="w-2 bg-theme-accent-sec rounded-t-sm" />
                       <motion.div animate={{ height: ["6px", "16px", "6px"] }} transition={{ repeat: Infinity, duration: 0.6, ease: "linear", delay: 0.1 }} className="w-2 bg-theme-accent-sec rounded-t-sm" />
                       <motion.div animate={{ height: ["6px", "32px", "6px"] }} transition={{ repeat: Infinity, duration: 0.9, ease: "linear", delay: 0.2 }} className="w-2 bg-theme-accent-sec rounded-t-sm" />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Info panel */}
              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col max-h-[85vh] overflow-y-auto">
                <div className="mb-10">
                  <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-theme-accent-sec font-bold mb-4 block">
                    {year} Singles Collection
                  </span>
                  <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-4 text-theme-text leading-tight">
                    {selectedSong.title}
                  </h2>
                  <h3 className="text-2xl md:text-3xl text-theme-accent font-serif italic">
                    {selectedSong.artist}
                  </h3>
                </div>

                <div className="flex gap-8 border-b border-theme-border mb-8 font-mono text-base md:text-lg">
                  <button 
                    onClick={() => setActiveTab('info')}
                    className={`pb-3 uppercase tracking-widest transition-colors font-bold ${activeTab === 'info' ? 'text-theme-text border-b-2 border-theme-accent' : 'text-theme-faint hover:text-theme-text'}`}
                  >
                    Info
                  </button>
                  <button 
                    onClick={() => setActiveTab('lyrics')}
                    className={`pb-3 uppercase tracking-widest transition-colors font-bold ${activeTab === 'lyrics' ? 'text-theme-text border-b-2 border-theme-accent' : 'text-theme-faint hover:text-theme-text'}`}
                  >
                    Lyrics
                  </button>
                </div>
                
                {activeTab === 'info' ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 flex-1 flex flex-col justify-center"
                  >
                    <div>
                      <h4 className="text-sm md:text-base uppercase tracking-widest text-theme-faint mb-2 font-bold">Tie-up Info</h4>
                      <p className="text-xl md:text-2xl text-theme-text leading-relaxed font-light">
                        {selectedSong.tieUp || 'Featured prominently on Oricon charts and Japanese pop culture.'}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base uppercase tracking-widest text-theme-faint mb-2 font-bold">Impact</h4>
                      <p className="text-lg md:text-xl text-theme-muted leading-relaxed">
                        This track was an iconic part of the music landscape during {year}, representing the unique sound and energy of the era.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 font-serif text-theme-muted italic leading-loose text-2xl md:text-3xl"
                  >
                    <p>
                      忘れないで<br/>
                      あの日の歌を<br/>
                      心の中で<br/>
                      響いている
                    </p>
                    <p>
                      (Don't forget<br/>
                      The song from that day<br/>
                      It's echoing<br/>
                      Inside my heart...)
                    </p>
                    <p className="text-sm font-sans not-italic text-theme-faint mt-10 uppercase tracking-widest font-bold">
                      * Sample simulated lyrics
                    </p>
                  </motion.div>
                )}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
