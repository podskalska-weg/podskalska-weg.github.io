import React, { useState, useEffect } from 'react';
import {
  Check,
  ChevronRight,
  CircleCheck,
  CircleX,
  ExternalLink,
  Gamepad2,
  Image as ImageIcon,
} from 'lucide-react';
import { UnifiedIcon } from '../utils/icons';

export function SlideRenderer({ slide, isPreview = false, deckKahootUrl = '' }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [slide?.id]);

  if (!slide) return null;

  const effectiveKahootUrl = slide.kahootUrl || deckKahootUrl || '';
  const stepsList = slide.steps || [];

  const containerClasses = `relative w-full h-full bg-[#0b1120] text-white overflow-hidden flex flex-col justify-between select-none ${
    isPreview ? 'p-6 text-sm' : 'p-8 md:p-14 lg:p-16'
  }`;

  return (
    <div className={containerClasses}>
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#00d2ff]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-sky-600/10 blur-[110px]" />

      {slide.type === 'title' && (
        <div className="relative z-10 my-auto flex flex-col items-start max-w-4xl">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#00d2ff]/15 border border-[#00d2ff]/40 text-[#00d2ff] font-bold tracking-wider uppercase text-xs md:text-sm mb-6">
            <UnifiedIcon
              name={slide.icon || 'Cpu'}
              size={18}
              className="p-1 border-0 bg-transparent shadow-none"
            />
            <span>{slide.badge || 'ICT'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] whitespace-pre-line text-white mb-6">
            {slide.title}
          </h1>
          <p className="text-lg sm:text-2xl text-slate-300 font-normal max-w-3xl leading-relaxed border-l-4 border-[#00d2ff] pl-5">
            {slide.subtitle}
          </p>
        </div>
      )}

      {slide.type === 'section' && (
        <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto">
          <UnifiedIcon name={slide.icon || 'Cpu'} size={56} className="mb-6 p-5 rounded-2xl" />
          <span className="text-[#00d2ff] font-extrabold tracking-[0.2em] uppercase text-sm md:text-base mb-3">
            {slide.badge || 'SEKCE'}
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white mb-6">{slide.title}</h2>
          <p className="text-lg sm:text-2xl text-slate-300 max-w-2xl leading-relaxed">
            {slide.subtitle}
          </p>
        </div>
      )}

      {slide.type === 'cards-3' && (
        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {slide.title}
            </h2>
          </div>

          {slide.analogy && (
            <div className="flex items-center gap-4 bg-slate-900/90 border border-[#00d2ff]/30 rounded-2xl p-4 sm:p-5 shadow-lg">
              <UnifiedIcon name="Sparkles" size={26} className="shrink-0" />
              <p className="text-slate-200 text-sm sm:text-lg font-medium leading-snug">
                {slide.analogy}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 my-auto">
            {(slide.cards || []).map((card, idx) => (
              <div
                key={idx}
                className="bg-slate-900/75 border border-slate-800 hover:border-[#00d2ff]/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <UnifiedIcon name={card.icon || 'Cpu'} size={28} />
                    {card.highlight && (
                      <span className="px-3 py-1 rounded-lg bg-[#00d2ff]/10 text-[#00d2ff] font-extrabold text-sm sm:text-base border border-[#00d2ff]/20">
                        {card.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.type === 'comparison' && (
        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              {slide.title}
            </h2>
          </div>

          {slide.analogy && (
            <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-3">
              <UnifiedIcon name="Info" size={20} className="shrink-0 p-1.5" />
              <p className="text-slate-300 text-sm sm:text-base">{slide.analogy}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-auto">
            {[slide.left, slide.right].map(
              (col, idx) =>
                col && (
                  <div
                    key={idx}
                    className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between ${
                      idx === 0
                        ? 'bg-slate-900/80 border-slate-800'
                        : 'bg-gradient-to-br from-slate-900/90 to-[#00d2ff]/10 border-[#00d2ff]/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <UnifiedIcon name={col.icon || 'Box'} size={30} />
                        <div>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                            {col.title}
                          </h3>
                          <p className="text-[#00d2ff] text-xs sm:text-sm font-semibold">
                            {col.subtitle}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-3 mt-4">
                        {(col.points || []).map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-slate-200 text-sm sm:text-base leading-relaxed"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#00d2ff] mt-2 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      )}

      {slide.type === 'split-image' && (
        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              {slide.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-6 space-y-4">
              {(slide.points || []).map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 flex items-start gap-4"
                >
                  <UnifiedIcon name={pt.icon || 'Cpu'} size={24} className="shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-base sm:text-xl font-bold text-white mb-1">{pt.title}</h4>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{pt.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-full rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-950 shadow-2xl flex items-center justify-center max-h-[340px]">
                {slide.imageUrl ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="w-full h-full max-h-[330px] object-contain"
                  />
                ) : (
                  <div className="p-12 text-slate-500 flex flex-col items-center">
                    <ImageIcon size={48} className="mb-2 text-slate-600" />
                    <span>Zde se zobrazí vložený obrázek</span>
                  </div>
                )}
              </div>
              {slide.imageCaption && (
                <span className="text-xs sm:text-sm text-slate-400 mt-2 italic">
                  {slide.imageCaption}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {slide.type === 'big-stat' && (
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              {slide.title}
            </h2>
          </div>

          <div className="my-auto text-center py-8 px-6 rounded-3xl bg-slate-900/80 border border-[#00d2ff]/30 shadow-[0_0_50px_rgba(0,210,255,0.1)]">
            <div className="text-4xl sm:text-7xl lg:text-8xl font-black text-[#00d2ff] tracking-tight mb-4">
              {slide.stat}
            </div>
            <div className="text-xl sm:text-3xl font-bold text-white mb-6">{slide.statLabel}</div>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              {slide.description}
            </p>
          </div>
        </div>
      )}

      {slide.type === 'steps-4' && (
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              {slide.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 my-auto">
            {stepsList.map((st, idx) => (
              <div
                key={idx}
                className="relative bg-slate-900/85 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black tracking-widest uppercase px-2.5 py-1 rounded bg-[#00d2ff]/15 text-[#00d2ff]">
                      {st.step || `KROK ${idx + 1}`}
                    </span>
                    <UnifiedIcon name={st.icon || 'Zap'} size={24} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{st.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{st.text}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Fáze {idx + 1} ze {stepsList.length}
                  </span>
                  {idx < stepsList.length - 1 && (
                    <ChevronRight size={16} className="text-[#00d2ff]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.type === 'summary' && (
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="text-[#00d2ff] font-bold tracking-widest uppercase text-xs sm:text-sm mb-1">
              {slide.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              {slide.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto">
            {(slide.boxes || []).map((box, idx) => (
              <div
                key={idx}
                className="bg-slate-900/85 border border-slate-800 rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800">
                  <UnifiedIcon name={box.icon || 'CheckCircle'} size={26} />
                  <h3 className="text-lg sm:text-xl font-bold text-white">{box.title}</h3>
                </div>
                <ul className="space-y-3">
                  {(box.items || []).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-slate-200 text-sm sm:text-base leading-relaxed"
                    >
                      <Check size={18} className="text-[#00d2ff] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.type === 'kahoot' && (
        <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00d2ff]/15 text-[#00d2ff] font-bold text-sm mb-4 border border-[#00d2ff]/30">
            <Gamepad2 size={18} />
            <span>INTERAKTIVNÍ OVĚŘENÍ ZNALOSTÍ</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-3">
            {slide.title || 'KAHOOT!'}
          </h2>
          <p className="text-slate-300 text-base sm:text-xl mb-8 max-w-2xl">
            {slide.subtitle || 'Čas na ověření znalostí'}
          </p>

          {effectiveKahootUrl ? (
            <div className="flex flex-col items-center gap-3 mb-6">
              <a
                href={effectiveKahootUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-lg sm:text-xl shadow-[0_0_35px_rgba(0,210,255,0.4)] hover:scale-[1.02] transition"
              >
                <Gamepad2 size={24} />
                <span>Spustit Kahoot!</span>
                <ExternalLink size={20} />
              </a>
              <span className="text-xs text-slate-400 font-mono truncate max-w-md">
                {effectiveKahootUrl}
              </span>
            </div>
          ) : (
            !slide.question && (
              <div className="px-5 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 text-sm">
                Odkaz na Kahoot zatím nebyl doplněn (vložte ho v Editoru).
              </div>
            )
          )}

          {slide.question && (
            <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-left shadow-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#00d2ff] mb-2">
                Rychlá kontrolní otázka pro třídu (klikněte pro odhalení správné odpovědi):
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-5">{slide.question}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(slide.options || []).map((opt, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = Number(slide.correctIndex) === idx;
                  const showResult = selectedAnswer !== null;

                  let btnStyle =
                    'bg-slate-800/80 border-slate-700 hover:border-[#00d2ff] text-slate-200';
                  if (showResult) {
                    if (isCorrect) {
                      btnStyle =
                        'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-500/20 border-rose-400 text-rose-200';
                    } else {
                      btnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAnswer(idx);
                      }}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span className="text-sm sm:text-base">{opt}</span>
                      {showResult && isCorrect && (
                        <CircleCheck size={20} className="text-emerald-400 shrink-0" />
                      )}
                      {showResult && isSelected && !isCorrect && (
                        <CircleX size={20} className="text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
