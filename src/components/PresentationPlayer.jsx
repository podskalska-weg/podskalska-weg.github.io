import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  List,
  Maximize2,
  PenLine,
  Pointer,
  X,
} from 'lucide-react';
import { SlideRenderer } from './SlideRenderer';
import { SlideThumbnail } from './SlideThumbnail';

export function PresentationPlayer({
  deck,
  currentSlideIndex,
  setCurrentSlideIndex,
  onExit,
  exitLabel = 'Zpět na portál',
  onEditSlide,
  onExportPdf,
  onExportPptx,
  isExportingPptx = false,
}) {
  const [laserActive, setLaserActive] = useState(false);
  const [laserPos, setLaserPos] = useState({ x: 0, y: 0 });
  const [showSlideDrawer, setShowSlideDrawer] = useState(false);
  const playerContainerRef = useRef(null);

  const slides = deck?.slides || [];
  const totalSlides = slides.length;
  const activeSlide = slides[currentSlideIndex] || slides[0];
  const progressPercent = totalSlides > 0 ? ((currentSlideIndex + 1) / totalSlides) * 100 : 0;

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showSlideDrawer) {
          setShowSlideDrawer(false);
        } else if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          setLaserActive(false);
          onExit();
        }
        return;
      }
      if (showSlideDrawer) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.min(prev + 1, Math.max(0, totalSlides - 1)));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'l' || e.key === 'L') {
        setLaserActive((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides, showSlideDrawer, onExit, setCurrentSlideIndex]);

  if (!deck) return null;

  return (
    <div
      ref={playerContainerRef}
      onMouseMove={(e) => {
        if (laserActive && !showSlideDrawer) {
          setLaserPos({ x: e.clientX, y: e.clientY });
        }
      }}
      className={`print:hidden fixed inset-0 bg-[#060a12] text-white flex flex-col justify-between z-50 select-none ${
        laserActive && !showSlideDrawer ? 'cursor-none' : ''
      }`}
    >
      {laserActive && !showSlideDrawer && (
        <div
          style={{ left: laserPos.x, top: laserPos.y }}
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-rose-500 shadow-[0_0_20px_8px_rgba(244,63,94,0.85)] border-2 border-white"
        />
      )}

      {/* Horní lišta přehrávače */}
      <div className="flex items-center justify-between px-6 py-3 bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-md z-20 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => {
              if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
              setLaserActive(false);
              setShowSlideDrawer(false);
              onExit();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition shrink-0"
          >
            <ChevronLeft size={18} />
            <span>{exitLabel}</span>
          </button>
          <span className="text-slate-600">|</span>
          <span className="font-bold text-white text-sm sm:text-base truncate">{deck.title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setLaserActive(!laserActive)}
            title="Laserové ukazovátko (Klávesa L)"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition ${
              laserActive
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <Pointer size={16} />
            <span className="hidden sm:inline">Ukazovátko (L)</span>
          </button>

          <button
            onClick={() => setShowSlideDrawer(!showSlideDrawer)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition ${
              showSlideDrawer
                ? 'bg-[#00d2ff]/20 text-[#00d2ff] border-[#00d2ff]/50'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <List size={16} />
            <span className="hidden sm:inline">
              Osnova ({currentSlideIndex + 1}/{totalSlides})
            </span>
          </button>

          {onEditSlide && (
            <button
              onClick={() => {
                if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                onEditSlide();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00d2ff]/15 hover:bg-[#00d2ff]/25 text-[#00d2ff] border border-[#00d2ff]/30 text-xs sm:text-sm font-semibold transition"
            >
              <PenLine size={16} />
              <span className="hidden sm:inline">Upravit slajd</span>
            </button>
          )}

          {onExportPdf && (
            <button
              onClick={() => onExportPdf(deck)}
              title="Stáhnout celou prezentaci jako PDF"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[#00d2ff] border border-[#00d2ff]/35 text-xs sm:text-sm font-semibold transition"
            >
              <Download size={15} />
              <span className="hidden sm:inline">PDF</span>
            </button>
          )}

          {onExportPptx && (
            <button
              disabled={isExportingPptx}
              onClick={() => onExportPptx(deck)}
              title="Stáhnout celou prezentaci pro PowerPoint (.pptx)"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-amber-300 border border-amber-400/35 text-xs sm:text-sm font-semibold transition"
            >
              <FileText size={15} />
              <span className="hidden sm:inline">{isExportingPptx ? 'Generuji...' : 'PPTX'}</span>
            </button>
          )}

          <button
            onClick={toggleFullscreen}
            title="Celá obrazovka (Klávesa F)"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      {/* Plocha slajdu + PowerPoint přehled miniatur */}
      <div
        onClick={() => {
          if (!showSlideDrawer && currentSlideIndex < totalSlides - 1) {
            setCurrentSlideIndex(currentSlideIndex + 1);
          }
        }}
        className="relative flex-1 flex items-center justify-center p-2 sm:p-6 overflow-hidden"
      >
        <div className="w-full h-full max-w-[1600px] max-h-[900px] rounded-2xl overflow-hidden shadow-[0_0_70px_rgba(0,0,0,0.8)] border border-slate-800/80">
          <SlideRenderer slide={activeSlide} deckKahootUrl={deck.kahootUrl} />
        </div>

        {showSlideDrawer && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 bg-[#060a12]/95 backdrop-blur-xl z-30 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-800 bg-slate-950/90 shrink-0">
              <div>
                <h4 className="font-extrabold text-white text-base sm:text-lg">
                  Přehled všech snímků ({totalSlides})
                </h4>
                <p className="text-xs text-slate-400">
                  Kliknutím na náhled přejdete přímo na vybraný snímek • Esc pro zavření
                </p>
              </div>
              <button
                onClick={() => setShowSlideDrawer(false)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold transition"
              >
                <X size={16} />
                <span>Zavřít</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8">
              <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {slides.map((s, idx) => {
                  const isCurrent = idx === currentSlideIndex;
                  return (
                    <button
                      key={s.id || idx}
                      onClick={() => {
                        setCurrentSlideIndex(idx);
                        setShowSlideDrawer(false);
                      }}
                      className={`group text-left rounded-2xl overflow-hidden border-2 transition-all flex flex-col bg-slate-900/90 ${
                        isCurrent
                          ? 'border-[#00d2ff] shadow-[0_0_25px_rgba(0,210,255,0.3)] scale-[1.01]'
                          : 'border-slate-800 hover:border-[#00d2ff]/60 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="relative w-full border-b border-slate-800/80">
                        <SlideThumbnail slide={s} deckKahootUrl={deck.kahootUrl} />
                        <span
                          className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[11px] font-mono font-extrabold shadow ${
                            isCurrent
                              ? 'bg-[#00d2ff] text-slate-950'
                              : 'bg-slate-950/85 text-slate-200 border border-slate-700'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                          {(s.title || '').replace(/\n/g, ' ')}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-extrabold uppercase text-[#00d2ff] shrink-0">
                            Aktuální
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spodní ovládání */}
      <div className="bg-slate-950/90 border-t border-slate-800/80 px-6 py-3 flex items-center justify-between z-20">
        <div className="text-xs sm:text-sm text-slate-400 font-medium">
          Slajd <strong className="text-white">{currentSlideIndex + 1}</strong> z{' '}
          <strong className="text-white">{totalSlides}</strong>
        </div>

        <div className="flex items-center gap-3">
          <button
            disabled={currentSlideIndex === 0}
            onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-semibold text-sm flex items-center gap-2 border border-slate-800 transition"
          >
            <ChevronLeft size={18} />
            <span>Předchozí</span>
          </button>
          <button
            disabled={currentSlideIndex >= totalSlides - 1}
            onClick={() => setCurrentSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1))}
            className="px-5 py-2 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] disabled:opacity-40 text-slate-950 font-bold text-sm flex items-center gap-2 transition shadow-[0_0_20px_rgba(0,210,255,0.3)]"
          >
            <span>Další slajd</span>
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
          <span>Šipky ← →</span>
          <span>•</span>
          <span>F = Fullscreen</span>
          <span>•</span>
          <span>Esc = Zpět</span>
        </div>
      </div>

      <div className="h-1.5 w-full bg-slate-900">
        <div
          className="h-full bg-[#00d2ff] transition-all duration-300 shadow-[0_0_12px_#00d2ff]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
