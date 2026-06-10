'use client';

import { ListMusic } from 'lucide-react';

type ReportSectionType = 'cover' | 'chapter' | 'section';

interface ReportSlideProps {
  sectionType: ReportSectionType;
  sectionLabel?: string;
  sectionTitle: string;
  bodyLines: string[];
  sectionIndex: number;
  totalSections: number;
  reportTitle: string;
  isLastSection: boolean;
  onNavigateToTimeline: () => void;
  onBackToHome: () => void;
}

function plain(s: string) {
  return s
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^[\*\-•]\s*/, '');
}

function isBullet(s: string) {
  return /^\s*[\*\-•]/.test(s);
}

function isNumbered(s: string) {
  return /^\s*\d+\.\s/.test(s);
}

const PALETTES = [
  { orb: '#a855f7', accent: '#c084fc', dim: 'rgba(168,85,247,0.08)' },
  { orb: '#0ea5e9', accent: '#38bdf8', dim: 'rgba(14,165,233,0.08)' },
  { orb: '#f97316', accent: '#fb923c', dim: 'rgba(249,115,22,0.08)' },
  { orb: '#10b981', accent: '#34d399', dim: 'rgba(16,185,129,0.08)' },
  { orb: '#ec4899', accent: '#f472b6', dim: 'rgba(236,72,153,0.08)' },
  { orb: '#84cc16', accent: '#a3e635', dim: 'rgba(132,204,22,0.08)' },
  { orb: '#6366f1', accent: '#818cf8', dim: 'rgba(99,102,241,0.08)' },
  { orb: '#f59e0b', accent: '#fbbf24', dim: 'rgba(245,158,11,0.08)' },
];

// ── Cover ──────────────────────────────────────────────────────────────────
function CoverLayout({ lines, pal }: { lines: string[]; pal: typeof PALETTES[0] }) {
  const items = lines.map(l => l.trim()).filter(Boolean).map(plain);
  const [uni, dept, ...rest] = items;

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 md:px-16 text-center gap-4 md:gap-6">
      <div
        className="rounded-full flex items-center justify-center border-2 mb-2"
        style={{ borderColor: pal.accent, width: 72, height: 72 }}
      >
        <span className="font-serif italic text-2xl" style={{ color: pal.accent }}>♪</span>
      </div>

      {uni && (
        <p className="font-bold text-theme-text text-2xl md:text-4xl tracking-tight">{uni}</p>
      )}
      {dept && (
        <p className="font-serif italic text-xl md:text-3xl" style={{ color: pal.accent }}>{dept}</p>
      )}

      <div className="h-px w-16 my-1" style={{ backgroundColor: pal.accent }} />

      {rest.map((line, i) => (
        <p key={i} className="text-base md:text-xl text-theme-text/60">{line}</p>
      ))}
    </div>
  );
}

// ── Chapter (## heading) ────────────────────────────────────────────────────
function ChapterLayout({
  label, title, bodyLines, pal, sectionIndex,
}: { label?: string; title: string; bodyLines: string[]; pal: typeof PALETTES[0]; sectionIndex: number }) {
  const meaningful = bodyLines.map(l => l.trim()).filter(Boolean);

  return (
    <div className="relative flex flex-col items-center justify-center h-full px-8 md:px-16 lg:px-24 text-center">
      {/* Ghost number — pure background decoration */}
      <div
        className="absolute inset-0 flex items-center justify-center font-black select-none pointer-events-none"
        style={{ fontSize: 'clamp(14rem, 35vw, 26rem)', color: pal.dim, lineHeight: 1, zIndex: 0 }}
      >
        {label ?? String(sectionIndex).padStart(2, '0')}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h2
          className="font-serif font-black italic text-theme-text max-w-3xl leading-tight"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          {title}
        </h2>

        <div
          className="h-1.5 rounded-full mt-6 md:mt-10 mb-6"
          style={{ width: 'clamp(4rem, 10vw, 10rem)', backgroundColor: pal.accent }}
        />

        {meaningful.length > 0 && (
          <div className="max-w-2xl space-y-3 text-center">
            {meaningful.map((line, i) => (
              <p key={i} className="text-xl md:text-2xl text-theme-text/70 font-light leading-relaxed">
                {plain(line)}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Section (### heading) ───────────────────────────────────────────────────
function SectionLayout({
  label, title, bodyLines, pal,
}: { label?: string; title: string; bodyLines: string[]; pal: typeof PALETTES[0] }) {
  const items = bodyLines
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => ({ bullet: isBullet(l) || isNumbered(l), text: plain(l.replace(/^\d+\.\s/, '')) }));

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 md:px-16 lg:px-24 py-8 text-center">
      {label && (
        <p
          className="font-mono uppercase tracking-[0.3em] mb-4 md:mb-6 text-base md:text-xl"
          style={{ color: pal.accent }}
        >
          {label}
        </p>
      )}

      <h3
        className="font-serif font-black italic text-theme-text max-w-3xl leading-tight mb-6 md:mb-10"
        style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
      >
        {title}
      </h3>

      <div className="max-w-2xl w-full space-y-4 md:space-y-5 overflow-y-auto" style={{ maxHeight: '45vh' }}>
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3 md:gap-4 text-left">
            {item.bullet && (
              <span
                className="shrink-0 rounded-full mt-2"
                style={{ width: 8, height: 8, backgroundColor: pal.accent, marginTop: '0.6rem' }}
              />
            )}
            <p
              className={`leading-relaxed text-theme-text/80 ${item.bullet ? 'font-normal' : 'font-light'}`}
              style={{ fontSize: 'clamp(1.05rem, 2vw, 1.4rem)' }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────
export function ReportSlide({
  sectionType,
  sectionLabel,
  sectionTitle,
  bodyLines,
  sectionIndex,
  totalSections,
  reportTitle,
  isLastSection,
  onNavigateToTimeline,
  onBackToHome,
}: ReportSlideProps) {
  const pal = PALETTES[sectionIndex % PALETTES.length];

  return (
    <div className="absolute inset-0 overflow-hidden bg-theme-bg">
      {/* Glowing orb — no blur, just opacity radial gradient for performance */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          background: `radial-gradient(circle, ${pal.orb} 0%, transparent 70%)`,
          opacity: 0.2,
          width: '70vw',
          height: '70vw',
          top: '-20vw',
          right: '-15vw',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">
        {sectionType === 'cover' ? (
          <CoverLayout lines={bodyLines} pal={pal} />
        ) : sectionType === 'chapter' ? (
          <ChapterLayout label={sectionLabel} title={sectionTitle} bodyLines={bodyLines} pal={pal} sectionIndex={sectionIndex} />
        ) : (
          <SectionLayout label={sectionLabel} title={sectionTitle} bodyLines={bodyLines} pal={pal} />
        )}
      </div>

      {/* CTA on last section */}
      {isLastSection && (
        <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-20">
          <button
            onClick={onNavigateToTimeline}
            className="flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg uppercase tracking-widest transition-colors duration-200 pointer-events-auto"
            style={{ background: pal.accent, color: '#050510' }}
          >
            <ListMusic className="w-5 h-5" />
            Şarkıları İncelemeye Başla
          </button>
        </div>
      )}
    </div>
  );
}
