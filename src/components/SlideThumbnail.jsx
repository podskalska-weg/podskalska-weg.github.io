import React, { useState, useEffect, useRef } from 'react';
import { SlideRenderer } from './SlideRenderer';

// Miniatura slajdu v poměru 16:9 (zmenšený živý náhled jako v PowerPointu)
export function SlideThumbnail({ slide, deckKahootUrl }) {
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(0.22);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const updateScale = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / 1280);
      }
    };
    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full aspect-video overflow-hidden bg-[#0b1120] pointer-events-none select-none"
    >
      <div
        style={{
          width: '1280px',
          height: '720px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute top-0 left-0"
      >
        <SlideRenderer slide={slide} isPreview={false} deckKahootUrl={deckKahootUrl} />
      </div>
    </div>
  );
}
