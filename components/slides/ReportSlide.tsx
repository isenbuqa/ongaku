'use client';

import { motion } from 'motion/react';
import { DecadeReport } from '@/lib/data';
import { ChevronLeft, ListMusic } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ReportSlideProps {
  report: DecadeReport | null;
  onNavigateToTimeline: () => void;
  onBackToHome: () => void;
  yearColorClass: string;
}

// Very basic markdown parser for our specific report format
function parseBasicMarkdown(md: string) {
  if (!md) return { __html: '' };

  let html = md
    // Headers
    .replace(/^### (.*$)/gim, '<h3 class="text-2xl font-bold mt-8 mb-4 text-theme-text">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-3xl font-bold mt-12 mb-6 text-theme-accent border-b border-theme-border pb-2">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-4xl md:text-5xl font-extrabold mb-8 text-theme-text">$1</h1>')
    
    // Bold
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    
    // Italic (optional if we have them)
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')

    // Lists (simple approach, wrapping items)
    .replace(/^\s*\*(.*$)/gim, '<li class="ml-6 list-disc mb-2 leading-relaxed text-theme-muted">$1</li>')
    .replace(/^\s*-(.*$)/gim, '<li class="ml-6 list-disc mb-2 leading-relaxed text-theme-muted">$1</li>')

    // Paragraphs
    // Split by double newline to handle paragraphs
    .split('\n\n')
    .map(block => {
      if (block.startsWith('<h') || block.startsWith('<li')) return block;
      if (block.includes('<li')) {
         // It's a list block, wrap in ul
         return `<ul class="mb-6">${block}</ul>`;
      }
      if (block.trim() === '---') return '<hr class="my-10 border-theme-border" />';
      return `<p class="mb-6 leading-relaxed text-lg md:text-xl text-theme-text font-light">${block}</p>`;
    })
    .join('\n');

  // Clean up stray ul wrappers
  html = html.replace(/<\/li>\n<li/g, '</li><li');

  return { __html: html };
}

export function ReportSlide({ report, onNavigateToTimeline, onBackToHome, yearColorClass }: ReportSlideProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-10 bg-theme-bg overflow-y-auto">
      {/* Background Gradient */}
      <div className={`fixed inset-0 opacity-10 bg-gradient-to-br ${yearColorClass} pointer-events-none`} />

      {/* Header / Nav */}
      <nav className="sticky top-0 z-50 bg-theme-bg/80 backdrop-blur-md border-b border-theme-border">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={onBackToHome}
            className="flex items-center gap-2 text-theme-faint hover:text-theme-accent transition-colors font-mono tracking-widest text-sm uppercase group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Ana Ekran
          </button>

          <button 
            onClick={onNavigateToTimeline}
            className="flex items-center gap-2 text-theme-text hover:text-theme-accent transition-colors font-mono tracking-widest text-sm uppercase group"
          >
            Şarkılara Geç
            <ListMusic className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </nav>

      {/* Report Content */}
      <motion.article 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto px-6 py-12 md:py-20"
      >
        {report ? (
          <div 
            className="prose prose-invert prose-lg max-w-none"
            dangerouslySetInnerHTML={parseBasicMarkdown(report.content_md)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-[50vh] text-theme-muted">
            <div className="w-10 h-10 border-4 border-theme-border border-t-theme-accent rounded-full animate-spin mb-4" />
            <p className="font-mono tracking-widest uppercase">Rapor Yükleniyor...</p>
          </div>
        )}
        
        {report && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 pt-10 border-t border-theme-border flex justify-center"
          >
            <button 
              onClick={onNavigateToTimeline}
              className="group relative flex items-center gap-4 py-4 px-10 border border-theme-border rounded-full hover:border-theme-accent hover:bg-theme-surface transition-all text-theme-text text-lg cursor-pointer"
            >
              <span className="uppercase tracking-[0.2em] font-bold opacity-80 group-hover:opacity-100 group-hover:text-theme-accent transition-colors">
                Şarkıları İncelemeye Başla
              </span>
              <div className="w-10 h-10 rounded-full bg-theme-surface flex items-center justify-center group-hover:bg-theme-accent transition-colors">
                <span className="block transform group-hover:translate-x-1 transition-transform text-theme-text group-hover:text-white">→</span>
              </div>
            </button>
          </motion.div>
        )}
      </motion.article>
    </div>
  );
}
