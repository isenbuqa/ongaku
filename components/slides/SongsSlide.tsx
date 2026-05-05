'use client';

import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { Song } from '@/lib/data';
import { useState, useRef, useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { EditableField } from '../EditableField';

function getYouTubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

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
  isLiveEditMode?: boolean;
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

export function SongsSlide({ year, songs, themeColor, isLiveEditMode }: SongsSlideProps) {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'lyrics'>('info');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isImpactExpanded, setIsImpactExpanded] = useState(false);

  const videoId = selectedSong?.audioUrl ? getYouTubeId(selectedSong.audioUrl) : null;

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('modal-state', { detail: { isOpen: !!selectedSong } }));
    return () => {
      window.dispatchEvent(new CustomEvent('modal-state', { detail: { isOpen: false } }));
    };
  }, [selectedSong]);

  const handleCardClick = (song: Song, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSong(song);
    setActiveTab('info');
    setIsPlaying(false);
    setIsImpactExpanded(false);
  };

  const closeModal = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedSong(null);
    setActiveTab('info');
    setIsPlaying(false);
  };

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedSong?.audioUrl) {
      alert('Bu şarkı için ses/video bağlantısı eklenmemiş.');
      return;
    }
    setIsPlaying(true);
  };

  return (
    <div className="relative w-full h-full flex flex-col px-4 sm:p-6 md:p-12 xl:px-24 text-theme-text justify-start md:justify-center z-10 mx-auto max-w-7xl pt-24 sm:pt-24 md:pt-24 lg:pt-32 pb-40 md:pb-28 overflow-y-auto md:overflow-hidden">

      <div className="mb-6 md:mb-12 shrink-0">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm md:text-lg uppercase tracking-[0.3em] text-theme-accent font-bold"
        >
          {year} Yılının En İyi 5 Şarkısı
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
              className="flex items-center group border-b border-theme-border/50 md:border-theme-border pb-4 pt-3 md:pb-6 md:pt-4 cursor-pointer transition-all px-2 md:px-4 -mx-2 md:-mx-4 rounded-lg hover:bg-theme-surface"
            >
              <div className="w-10 h-10 md:w-24 md:h-24 flex items-center justify-center font-serif italic text-2xl md:text-4xl text-theme-faint group-hover:text-theme-accent transition-colors shrink-0">
                0{index + 1}
              </div>

              {/* Preserved Image */}
              <div className="relative w-14 h-14 md:w-24 md:h-24 ml-2 md:ml-6 shrink-0 rounded-lg md:rounded-lg overflow-hidden transition-all bg-theme-surface">
                <CoverImage
                  src={song.imageUrl || song.cover_url || ''}
                  alt={song.title}
                />
              </div>

              <div className="flex-1 ml-4 md:ml-8 flex flex-col justify-center overflow-hidden">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline md:mb-3">
                  <h4 className="text-xl md:text-4xl font-medium tracking-tight group-hover:text-theme-text transition-colors truncate">
                    {song.title}
                  </h4>
                  <span className="text-sm md:text-xl opacity-60 font-mono mt-0.5 md:mt-0 font-medium truncate">
                    {song.artist}
                  </span>
                </div>

                {song.tieUp && (
                  <p className="text-xs md:text-sm uppercase tracking-wider text-theme-accent-sec opacity-80 mt-1 md:mt-0 font-bold truncate">
                    {song.tieUp}
                  </p>
                )}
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
              className="relative w-full max-w-6xl bg-theme-bg border border-theme-border rounded-2xl md:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={(e) => closeModal(e)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-theme-overlay/80 backdrop-blur-sm text-theme-faint hover:text-theme-text hover:bg-theme-overlay transition-all border border-transparent hover:border-theme-border-hover shadow-lg"
              >
                <X size={24} />
              </button>

              {/* Large Cover Art area */}
              <div className="relative w-full md:w-1/2 min-h-[300px] sm:min-h-[400px] md:min-h-[600px] bg-theme-surface flex flex-col shrink-0">
                <div className="relative flex-1 w-full h-full bg-black overflow-hidden">
                  {!isPlaying ? (
                    <>
                      <CoverImage
                        src={selectedSong.imageUrl || selectedSong.cover_url || ''}
                        alt={selectedSong.title}
                        isLarge={true}
                      />

                      {/* Playback Overlay */}
                      <div className="absolute inset-0 bg-black/40 pointer-events-none transition-opacity duration-300" />

                      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                        <button
                          onClick={handlePlayToggle}
                          className="w-24 h-24 bg-theme-accent/90 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:scale-110 hover:bg-theme-accent transition-all shadow-2xl pointer-events-auto"
                        >
                          <Play size={40} fill="currentColor" className="ml-2" />
                        </button>
                      </div>

                      <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none z-20">
                        <span className="text-white/80 text-sm font-bold tracking-widest uppercase bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                          VİDEOYU / SESİ OYNAT
                        </span>
                      </div>
                    </>
                  ) : videoId ? (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute top-0 left-0 w-full h-full"
                    ></iframe>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-black">
                      <span className="text-white">Geçersiz video linki</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Info panel */}
              <div className="w-full md:w-1/2 p-6 md:p-10 lg:p-16 flex flex-col md:h-[800px] md:max-h-[85vh] md:overflow-y-auto">
                <div className="mb-10">
                  <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-theme-accent-sec font-bold mb-4 block">
                    {year} Şarkı Koleksiyonu
                  </span>
                  <EditableField
                    tableName="songs"
                    recordId={selectedSong.id}
                    columnName="title"
                    initialValue={selectedSong.title}
                    isLiveEditMode={isLiveEditMode}
                    as="h2"
                    className="text-4xl md:text-6xl font-medium tracking-tight mb-4 text-theme-text leading-tight block"
                    onSaveLocally={(val) => setSelectedSong({ ...selectedSong, title: val })}
                  />
                  <EditableField
                    tableName="songs"
                    recordId={selectedSong.id}
                    columnName="artist"
                    initialValue={selectedSong.artist}
                    isLiveEditMode={isLiveEditMode}
                    as="h3"
                    className="text-2xl md:text-3xl text-theme-accent font-serif italic block"
                    onSaveLocally={(val) => setSelectedSong({ ...selectedSong, artist: val })}
                  />
                </div>

                <div className="flex gap-8 border-b border-theme-border mb-8 font-mono text-base md:text-lg">
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`pb-3 uppercase tracking-widest transition-colors font-bold ${activeTab === 'info' ? 'text-theme-text border-b-2 border-theme-accent' : 'text-theme-faint hover:text-theme-text'}`}
                  >
                    BİLGİ
                  </button>
                  <button
                    onClick={() => setActiveTab('lyrics')}
                    className={`pb-3 uppercase tracking-widest transition-colors font-bold ${activeTab === 'lyrics' ? 'text-theme-text border-b-2 border-theme-accent' : 'text-theme-faint hover:text-theme-text'}`}
                  >
                    SÖZLER
                  </button>
                </div>

                <AnimatePresence mode="wait">
                {activeTab === 'info' ? (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-8 flex-1 flex flex-col"
                  >
                    <div>
                      <h4 className="text-sm md:text-base uppercase tracking-widest text-theme-faint mb-2 font-bold">Medya & Bağlantı Bilgisi</h4>
                      <EditableField
                        tableName="songs"
                        recordId={selectedSong.id}
                        columnName="tie_up_details"
                        initialValue={selectedSong.tieUp || ''}
                        isLiveEditMode={isLiveEditMode}
                        as="p"
                        multiline
                        className="text-xl md:text-2xl text-theme-text leading-relaxed font-light block"
                        onSaveLocally={(val) => setSelectedSong({ ...selectedSong, tieUp: val })}
                      />
                    </div>
                    <div className="mb-8">
                      <h4 className="text-sm md:text-base uppercase tracking-widest text-theme-faint mb-2 font-bold">Etkisi</h4>
                      {isLiveEditMode ? (
                        <EditableField
                          tableName="songs"
                          recordId={selectedSong.id}
                          columnName="impact"
                          initialValue={selectedSong.impact || ''}
                          isLiveEditMode={isLiveEditMode}
                          as="div"
                          multiline
                          className="text-lg md:text-xl text-theme-muted leading-relaxed block min-h-[50px] whitespace-pre-wrap"
                          onSaveLocally={(val) => setSelectedSong({ ...selectedSong, impact: val })}
                        />
                      ) : (
                        <div className="text-lg md:text-xl text-theme-muted leading-relaxed block whitespace-pre-wrap">
                          {isImpactExpanded 
                            ? selectedSong.impact 
                            : (selectedSong.impact?.split('\n')[0] || '')}
                          
                          {selectedSong.impact && selectedSong.impact.includes('\n') && (
                            <button 
                              onClick={() => setIsImpactExpanded(!isImpactExpanded)}
                              className="mt-2 block text-theme-accent text-sm md:text-base uppercase font-bold tracking-widest hover:text-theme-text transition-colors"
                            >
                              {isImpactExpanded ? 'Daralt' : 'Genişlet'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="lyrics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 font-serif text-theme-muted italic leading-loose text-2xl md:text-3xl w-full flex-1"
                  >
                    <EditableField
                      tableName="songs"
                      recordId={selectedSong.id}
                      columnName="lyrics"
                      initialValue={selectedSong.lyrics || ''}
                      isLiveEditMode={isLiveEditMode}
                      as="div"
                      multiline
                      className="whitespace-pre-wrap block w-full min-h-[100px]"
                      onSaveLocally={(val) => setSelectedSong({ ...selectedSong, lyrics: val })}
                    />
                    {!selectedSong.lyrics && (
                      <p className="text-xl md:text-2xl text-theme-muted font-light italic">
                        Şarkı sözleri yakında eklenecektir. Tıklayıp ekleyebilirsiniz.
                      </p>
                    )}

                  </motion.div>
                )}
                </AnimatePresence>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
