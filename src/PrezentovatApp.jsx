import React, { useState, useEffect } from 'react';
import { BookOpen, Cloud, Download, FileText, Play, Search } from 'lucide-react';
import * as fb from './services/firebaseService';
import { INITIAL_PRESENTATIONS } from './data';
import { UnifiedIcon } from './utils/icons';
import { exportDeckToPptx } from './utils/exportPptx';
import { PresentationPlayer } from './components/PresentationPlayer';
import { PrintSlidesLayer } from './components/PrintSlidesLayer';

export function PrezentovatApp() {
  const [presentations, setPresentations] = useState(INITIAL_PRESENTATIONS);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState('list'); // 'list' | 'present'
  const [activeDeckId, setActiveDeckId] = useState(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Vše');
  const [printDeck, setPrintDeck] = useState(null);
  const [exportingPptxId, setExportingPptxId] = useState(null);

  useEffect(() => {
    async function loadDecks() {
      let loadedDecks = INITIAL_PRESENTATIONS;
      try {
        if (fb.isConfigured()) {
          loadedDecks = await fb.loadPresentationsOnly();
        }
      } catch (err) {
        console.warn('Načítám lokální zálohu prezentací:', err);
      } finally {
        setPresentations(loadedDecks);
        const params = new URLSearchParams(window.location.search);
        const requestedId = params.get('id');
        if (requestedId) {
          const match = loadedDecks.find((d) => d.id === requestedId);
          if (match) {
            setActiveDeckId(match.id);
            setCurrentSlideIndex(0);
            setView('present');
          }
        }
        setIsLoading(false);
      }
    }
    loadDecks();
  }, []);

  const handleExportPdf = (deck) => {
    if (!deck) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPrintDeck(deck);
  };

  const handleExportPptx = async (deck) => {
    if (!deck || exportingPptxId) return;
    setExportingPptxId(deck.id);
    try {
      await exportDeckToPptx(deck);
    } catch (err) {
      console.error('Chyba při generování PPTX:', err);
      alert('Nepodařilo se vygenerovat PPTX: ' + (err.message || err));
    } finally {
      setExportingPptxId(null);
    }
  };

  const startPresentation = (deckId, slideIdx = 0) => {
    setActiveDeckId(deckId);
    setCurrentSlideIndex(slideIdx);
    setView('present');
  };

  const activeDeck = presentations.find((p) => p.id === activeDeckId) || presentations[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-white flex flex-col items-center justify-center gap-4 p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff] animate-pulse">
          <Cloud size={30} />
        </div>
        <div className="text-lg font-bold">Načítám prezentace...</div>
      </div>
    );
  }

  if (view === 'present' && activeDeck) {
    return (
      <>
        <PrintSlidesLayer deck={printDeck} onDone={() => setPrintDeck(null)} />
        <PresentationPlayer
          deck={activeDeck}
          currentSlideIndex={currentSlideIndex}
          setCurrentSlideIndex={setCurrentSlideIndex}
          onExit={() => setView('list')}
          exitLabel="Výběr prezentací"
          onExportPdf={handleExportPdf}
          onExportPptx={handleExportPptx}
          isExportingPptx={exportingPptxId === activeDeck.id}
        />
      </>
    );
  }

  const dynamicCategories = Array.from(
    new Set(presentations.map((p) => p.category).filter(Boolean))
  );
  const categories = ['Vše', ...dynamicCategories];

  const filteredPresentations = presentations.filter((p) => {
    const matchesCategory = selectedCategory === 'Vše' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (p.title || '').toLowerCase().includes(q) || (p.subtitle || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PrintSlidesLayer deck={printDeck} onDone={() => setPrintDeck(null)} />

      <div className="print:hidden min-h-screen bg-[#0b1120] text-slate-100 flex flex-col">
        <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff]">
                <BookOpen size={22} />
              </div>
              <div>
                <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
                  Výukové prezentace ICT
                </h1>
                <p className="text-xs text-slate-400">
                  Vyberte téma pro spuštění nebo stažení prezentace (PDF / PPTX)
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-8">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/50'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Hledat téma..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00d2ff]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPresentations.map((deck) => {
              const isExportingThis = exportingPptxId === deck.id;
              return (
                <div
                  key={deck.id}
                  className="group bg-slate-900/75 hover:bg-slate-900 border border-slate-800 hover:border-[#00d2ff]/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <UnifiedIcon name={deck.icon || 'Cpu'} size={28} />
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
                          {deck.category} • {deck.slides.length} slajdů
                        </span>
                        <h2 className="text-xl font-extrabold text-white group-hover:text-[#00d2ff] transition">
                          {deck.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">{deck.subtitle}</p>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {deck.slides.slice(1, 6).map((s, idx) => (
                        <span
                          key={idx}
                          onClick={() => startPresentation(deck.id, idx + 1)}
                          className="text-xs px-2.5 py-1 rounded-md bg-slate-950/90 text-slate-300 border border-slate-800 hover:border-[#00d2ff]/40 cursor-pointer transition truncate max-w-[200px]"
                        >
                          {idx + 2}. {s.title}
                        </span>
                      ))}
                      {deck.slides.length > 6 && (
                        <span className="text-xs px-2.5 py-1 rounded-md bg-slate-950/50 text-slate-500">
                          +{deck.slides.length - 6} dalších
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center gap-2.5">
                    <button
                      onClick={() => startPresentation(deck.id, 0)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-[0_0_20px_rgba(0,210,255,0.2)]"
                    >
                      <Play size={16} fill="currentColor" />
                      <span>Spustit</span>
                    </button>
                    <button
                      onClick={() => handleExportPdf(deck)}
                      title="Stáhnout prezentaci jako PDF"
                      className="py-2.5 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-[#00d2ff] font-semibold text-sm flex items-center gap-1.5 border border-slate-700 transition shrink-0"
                    >
                      <Download size={15} />
                      <span>PDF</span>
                    </button>
                    <button
                      disabled={Boolean(exportingPptxId)}
                      onClick={() => handleExportPptx(deck)}
                      title="Stáhnout prezentaci pro PowerPoint (.pptx)"
                      className="py-2.5 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-amber-300 hover:text-amber-200 font-semibold text-sm flex items-center gap-1.5 border border-amber-400/30 transition shrink-0"
                    >
                      <FileText size={15} />
                      <span>{isExportingThis ? 'Generuji...' : 'PPTX'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </>
  );
}
