import React, { useEffect } from 'react';
import { SlideRenderer } from './SlideRenderer';

// Skrytá vrstva pro vektorový PDF export 16:9 (viditelná jen při tisku / Uložit jako PDF)
export function PrintSlidesLayer({ deck, onDone }) {
  useEffect(() => {
    if (!deck) return;
    const originalTitle = document.title;
    document.title = (deck.title || 'Prezentace').replace(/[\\/:*?"<>|]/g, '-');

    const cleanup = () => {
      document.title = originalTitle;
      onDone();
    };

    window.addEventListener('afterprint', cleanup);
    const timer = setTimeout(() => {
      window.print();
    }, 300);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('afterprint', cleanup);
      document.title = originalTitle;
    };
  }, [deck, onDone]);

  if (!deck) return null;

  return (
    <div className="hidden print:block">
      {(deck.slides || []).map((s, idx) => (
        <div key={s.id || idx} className="print-slide-page">
          <SlideRenderer slide={s} isPreview={false} deckKahootUrl={deck.kahootUrl} />
          <div className="absolute bottom-3 right-5 text-xs font-mono font-bold text-slate-500/80 pointer-events-none">
            {idx + 1} / {deck.slides.length}
          </div>
        </div>
      ))}
    </div>
  );
}
