import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, Play, Settings, Trash2 } from 'lucide-react';
import { SlideRenderer } from '../components/SlideRenderer';
import { SlideEditorFields } from './SlideEditorFields';
import { DEFAULT_CATEGORIES, SLIDE_TEMPLATE_BUTTONS } from '../utils/slideTemplates';

export function SlideEditor({
  presentations,
  activeDeck,
  currentSlideIndex,
  setActiveDeckId,
  setCurrentSlideIndex,
  onUpdateDeck,
  onUpdateSlide,
  onChangeSlideType,
  onAddSlide,
  onMoveSlide,
  onDeleteSlide,
  onStartPresentation,
  onOpenIconPicker,
  onImageUpload,
}) {
  const [showDeckMetaEditor, setShowDeckMetaEditor] = useState(false);

  if (!activeDeck) return null;
  const activeSlide = activeDeck.slides[currentSlideIndex] || activeDeck.slides[0];

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
      {/* Levý panel: výběr prezentace, metadata, šablony a seznam slajdů */}
      <aside className="w-full lg:w-72 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 p-4 flex flex-col justify-between overflow-y-auto max-h-[35vh] lg:max-h-[calc(100vh-65px)]">
        <div>
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Upravovaná prezentace:
              </label>
              <button
                onClick={() => setShowDeckMetaEditor((prev) => !prev)}
                className="text-[11px] font-bold text-[#00d2ff] hover:underline flex items-center gap-1"
              >
                <Settings size={12} />
                <span>{showDeckMetaEditor ? 'Skrýt info' : 'Info / Název'}</span>
              </button>
            </div>
            <select
              value={activeDeck.id}
              onChange={(e) => {
                setActiveDeckId(e.target.value);
                setCurrentSlideIndex(0);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none focus:border-[#00d2ff]"
            >
              {presentations.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          {showDeckMetaEditor && (
            <div className="mb-4 p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  Název prezentace
                </label>
                <input
                  type="text"
                  value={activeDeck.title || ''}
                  onChange={(e) =>
                    onUpdateDeck((deck) => ({
                      ...deck,
                      title: e.target.value,
                      updatedAt: new Date().toISOString().slice(0, 10),
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  Podnadpis (na kartě)
                </label>
                <textarea
                  rows={2}
                  value={activeDeck.subtitle || ''}
                  onChange={(e) =>
                    onUpdateDeck((deck) => ({
                      ...deck,
                      subtitle: e.target.value,
                      updatedAt: new Date().toISOString().slice(0, 10),
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Kategorie</label>
                <select
                  value={activeDeck.category || 'Hardware'}
                  onChange={(e) =>
                    onUpdateDeck((deck) => ({
                      ...deck,
                      category: e.target.value,
                      updatedAt: new Date().toISOString().slice(0, 10),
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                >
                  {DEFAULT_CATEGORIES.filter((c) => c !== 'Vše').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="mb-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#00d2ff] mb-1.5">
              + Přidat nový slajd (Šablona):
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {SLIDE_TEMPLATE_BUTTONS.map((tpl) => (
                <button
                  key={tpl.type}
                  onClick={() => onAddSlide(tpl.type)}
                  className="text-left px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-[#00d2ff]/15 text-slate-300 hover:text-[#00d2ff] border border-slate-800 hover:border-[#00d2ff]/40 text-xs font-medium transition"
                >
                  + {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Slajdy v prezentaci ({activeDeck.slides.length}):
            </div>
            {activeDeck.slides.map((s, idx) => (
              <div
                key={s.id || idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`group p-2.5 rounded-xl border cursor-pointer transition flex items-center justify-between gap-2 ${
                  idx === currentSlideIndex
                    ? 'bg-[#00d2ff]/15 border-[#00d2ff] text-white'
                    : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-xs font-mono font-bold text-[#00d2ff]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="truncate">
                    <div className="text-xs font-bold truncate text-white">{s.title}</div>
                    <div className="text-[10px] text-slate-500 uppercase">{s.type}</div>
                  </div>
                </div>
                {idx === currentSlideIndex && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveSlide(-1);
                      }}
                      className="p-1 hover:text-[#00d2ff]"
                      title="Posunout výše"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMoveSlide(1);
                      }}
                      className="p-1 hover:text-[#00d2ff]"
                      title="Posunout níže"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSlide();
                      }}
                      className="p-1 hover:text-rose-400"
                      title="Smazat slajd"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Prostřední panel: živý náhled slajdu */}
      <div className="flex-1 bg-[#070b14] p-4 sm:p-6 flex flex-col justify-between overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Eye size={15} className="text-[#00d2ff]" />
            <span>
              Živý náhled slajdu {currentSlideIndex + 1} / {activeDeck.slides.length}
            </span>
          </div>
          <button
            onClick={() => onStartPresentation(activeDeck.id, currentSlideIndex)}
            className="px-4 py-1.5 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
          >
            <Play size={15} fill="currentColor" />
            <span>Promítat od tohoto slajdu</span>
          </button>
        </div>
        <div className="my-auto w-full aspect-video max-h-[68vh] mx-auto rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
          <SlideRenderer slide={activeSlide} isPreview={true} deckKahootUrl={activeDeck.kahootUrl} />
        </div>
        <div className="mt-3 text-center text-xs text-slate-500">
          Změny se ihned propisují do náhledu. Nezapomeňte je uložit do Firebase přes horní lištu.
        </div>
      </div>

      {/* Pravý panel: formulář polí slajdu */}
      <SlideEditorFields
        activeSlide={activeSlide}
        onUpdateSlide={onUpdateSlide}
        onChangeSlideType={onChangeSlideType}
        onOpenIconPicker={onOpenIconPicker}
        onImageUpload={onImageUpload}
      />
    </div>
  );
}
