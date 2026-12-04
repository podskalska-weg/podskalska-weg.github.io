import React from 'react';
import { Image as ImageIcon, PenLine, Upload } from 'lucide-react';
import { UnifiedIcon } from '../utils/icons';
import { SLIDE_LAYOUT_OPTIONS } from '../utils/slideTemplates';
import { PRESET_IMAGES } from '../data/obrazky';

export function SlideEditorFields({
  activeSlide,
  onUpdateSlide,
  onChangeSlideType,
  onOpenIconPicker,
  onImageUpload,
}) {
  if (!activeSlide) return null;

  return (
    <aside className="w-full lg:w-96 bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800 p-5 overflow-y-auto max-h-[50vh] lg:max-h-[calc(100vh-65px)] space-y-5">
      <div className="pb-3 border-b border-slate-800">
        <h3 className="font-extrabold text-white text-base flex items-center gap-2">
          <PenLine size={18} className="text-[#00d2ff]" />
          <span>Úprava obsahu slajdu</span>
        </h3>
        <p className="text-xs text-slate-400">
          Změňte texty, klikněte na ikonu pro výměnu nebo vložte obrázek
        </p>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1">
          Šablona rozvržení (Layout)
        </label>
        <select
          value={activeSlide.type}
          onChange={(e) => onChangeSlideType(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
        >
          {SLIDE_LAYOUT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {activeSlide.type !== 'kahoot' && (
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">
            Horní azurový štítek (Kategorie)
          </label>
          <input
            type="text"
            value={activeSlide.badge || ''}
            onChange={(e) => onUpdateSlide({ badge: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
          />
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1">Hlavní nadpis slajdu</label>
        <textarea
          rows={2}
          value={activeSlide.title || ''}
          onChange={(e) => onUpdateSlide({ title: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
        />
      </div>

      {(activeSlide.type === 'title' ||
        activeSlide.type === 'section' ||
        activeSlide.type === 'kahoot') && (
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Podnadpis / Popis</label>
          <textarea
            rows={2}
            value={activeSlide.subtitle || ''}
            onChange={(e) => onUpdateSlide({ subtitle: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
          />
        </div>
      )}

      {(activeSlide.type === 'title' || activeSlide.type === 'section') && (
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Hlavní ikona slajdu</label>
          <button
            onClick={() => onOpenIconPicker((selectedIcon) => onUpdateSlide({ icon: selectedIcon }))}
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#00d2ff] text-sm text-white"
          >
            <UnifiedIcon name={activeSlide.icon || 'Cpu'} size={20} className="p-1.5" />
            <span>Změnit ikonu ({activeSlide.icon || 'Cpu'})</span>
          </button>
        </div>
      )}

      {(activeSlide.type === 'cards-3' || activeSlide.type === 'comparison') && (
        <div>
          <label className="block text-xs font-bold text-[#00d2ff] mb-1">
            Přirovnání / ELI5 Analogie (Horní box)
          </label>
          <textarea
            rows={2}
            value={activeSlide.analogy || ''}
            onChange={(e) => onUpdateSlide({ analogy: e.target.value })}
            placeholder="Např. Frekvence je jako cyklista na rotopedu..."
            className="w-full bg-slate-900 border border-[#00d2ff]/40 rounded-xl px-3 py-2 text-sm text-white"
          />
        </div>
      )}

      {activeSlide.type === 'cards-3' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold uppercase text-[#00d2ff]">
            Jednotlivé karty (3 sloupce):
          </div>
          {(activeSlide.cards || []).map((card, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Karta #{idx + 1}</span>
                <button
                  onClick={() =>
                    onOpenIconPicker((selectedIcon) => {
                      const nextCards = [...activeSlide.cards];
                      nextCards[idx] = { ...nextCards[idx], icon: selectedIcon };
                      onUpdateSlide({ cards: nextCards });
                    })
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-[#00d2ff]/20 text-xs text-[#00d2ff] border border-slate-700"
                >
                  <UnifiedIcon
                    name={card.icon}
                    size={14}
                    className="p-1 border-0 bg-transparent shadow-none"
                  />
                  <span>Ikona: {card.icon}</span>
                </button>
              </div>
              <input
                type="text"
                value={card.highlight || ''}
                onChange={(e) => {
                  const nextCards = [...activeSlide.cards];
                  nextCards[idx] = { ...nextCards[idx], highlight: e.target.value };
                  onUpdateSlide({ cards: nextCards });
                }}
                placeholder="Zvýrazněný parametr (např. 6 až 8 jader)"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-[#00d2ff] font-bold"
              />
              <input
                type="text"
                value={card.title || ''}
                onChange={(e) => {
                  const nextCards = [...activeSlide.cards];
                  nextCards[idx] = { ...nextCards[idx], title: e.target.value };
                  onUpdateSlide({ cards: nextCards });
                }}
                placeholder="Nadpis karty"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
              />
              <textarea
                rows={2}
                value={card.text || ''}
                onChange={(e) => {
                  const nextCards = [...activeSlide.cards];
                  nextCards[idx] = { ...nextCards[idx], text: e.target.value };
                  onUpdateSlide({ cards: nextCards });
                }}
                placeholder="Popis karty"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>
          ))}
        </div>
      )}

      {activeSlide.type === 'comparison' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold uppercase text-[#00d2ff]">
            Porovnávané sloupce (Vlevo vs. Vpravo):
          </div>
          {[
            { key: 'left', label: 'Levý sloupec' },
            { key: 'right', label: 'Pravý sloupec' },
          ].map(({ key, label }) => {
            const col = activeSlide[key] || { icon: 'Box', title: '', subtitle: '', points: [] };
            return (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{label}</span>
                  <button
                    onClick={() =>
                      onOpenIconPicker((selectedIcon) =>
                        onUpdateSlide({ [key]: { ...col, icon: selectedIcon } })
                      )
                    }
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-[#00d2ff]/20 text-xs text-[#00d2ff] border border-slate-700"
                  >
                    <UnifiedIcon
                      name={col.icon || 'Box'}
                      size={14}
                      className="p-1 border-0 bg-transparent shadow-none"
                    />
                    <span>Ikona: {col.icon || 'Box'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={col.title || ''}
                  onChange={(e) => onUpdateSlide({ [key]: { ...col, title: e.target.value } })}
                  placeholder="Nadpis sloupce"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
                />
                <input
                  type="text"
                  value={col.subtitle || ''}
                  onChange={(e) => onUpdateSlide({ [key]: { ...col, subtitle: e.target.value } })}
                  placeholder="Podtitul"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-[#00d2ff]"
                />
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">
                    Odrážky (každý řádek = 1 bod):
                  </label>
                  <textarea
                    rows={3}
                    value={(col.points || []).join('\n')}
                    onChange={(e) =>
                      onUpdateSlide({ [key]: { ...col, points: e.target.value.split('\n') } })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeSlide.type === 'split-image' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold uppercase text-[#00d2ff]">Obrázek na slajdu:</div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">
              1. Nahrát vlastní obrázek z počítače:
            </label>
            <label className="w-full py-2.5 px-4 rounded-xl bg-[#00d2ff]/15 hover:bg-[#00d2ff]/25 text-[#00d2ff] border border-[#00d2ff]/40 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition">
              <Upload size={16} />
              <span>Vybrat soubor obrázku (PNG, JPG, SVG)</span>
              <input type="file" accept="image/*" onChange={onImageUpload} className="hidden" />
            </label>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              2. Nebo vložit URL odkaz obrázku:
            </label>
            <input
              type="text"
              value={activeSlide.imageUrl?.startsWith('data:') ? '' : activeSlide.imageUrl || ''}
              onChange={(e) => onUpdateSlide({ imageUrl: e.target.value })}
              placeholder="https://..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              3. Nebo vybrat hotové IT schéma:
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {PRESET_IMAGES.map((img) => (
                <button
                  key={img.id}
                  onClick={() => onUpdateSlide({ imageUrl: img.url, imageCaption: img.name })}
                  className="text-left px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-2"
                >
                  <ImageIcon size={14} className="text-[#00d2ff]" />
                  <span>{img.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Popisek pod obrázkem:</label>
            <input
              type="text"
              value={activeSlide.imageCaption || ''}
              onChange={(e) => onUpdateSlide({ imageCaption: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
            />
          </div>

          <div className="text-xs font-bold uppercase text-[#00d2ff] pt-2">Textové body vlevo:</div>
          {(activeSlide.points || []).map((pt, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Bod #{idx + 1}</span>
                <button
                  onClick={() =>
                    onOpenIconPicker((selectedIcon) => {
                      const nextPts = [...activeSlide.points];
                      nextPts[idx] = { ...nextPts[idx], icon: selectedIcon };
                      onUpdateSlide({ points: nextPts });
                    })
                  }
                  className="text-xs text-[#00d2ff] hover:underline"
                >
                  Změnit ikonu ({pt.icon})
                </button>
              </div>
              <input
                type="text"
                value={pt.title || ''}
                onChange={(e) => {
                  const nextPts = [...activeSlide.points];
                  nextPts[idx] = { ...nextPts[idx], title: e.target.value };
                  onUpdateSlide({ points: nextPts });
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
              />
              <textarea
                rows={2}
                value={pt.text || ''}
                onChange={(e) => {
                  const nextPts = [...activeSlide.points];
                  nextPts[idx] = { ...nextPts[idx], text: e.target.value };
                  onUpdateSlide({ points: nextPts });
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>
          ))}
        </div>
      )}

      {activeSlide.type === 'big-stat' && (
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div>
            <label className="block text-xs font-bold text-[#00d2ff] mb-1">Obří číslo / údaj</label>
            <input
              type="text"
              value={activeSlide.stat || ''}
              onChange={(e) => onUpdateSlide({ stat: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-base font-extrabold text-[#00d2ff]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Podtitul čísla</label>
            <input
              type="text"
              value={activeSlide.statLabel || ''}
              onChange={(e) => onUpdateSlide({ statLabel: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Vysvětlující komentář
            </label>
            <textarea
              rows={3}
              value={activeSlide.description || ''}
              onChange={(e) => onUpdateSlide({ description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300"
            />
          </div>
        </div>
      )}

      {activeSlide.type === 'steps-4' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold uppercase text-[#00d2ff]">Jednotlivé kroky procesu:</div>
          {(activeSlide.steps || []).map((st, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Krok #{idx + 1}</span>
                <button
                  onClick={() =>
                    onOpenIconPicker((selectedIcon) => {
                      const nextSteps = [...activeSlide.steps];
                      nextSteps[idx] = { ...nextSteps[idx], icon: selectedIcon };
                      onUpdateSlide({ steps: nextSteps });
                    })
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-[#00d2ff]/20 text-xs text-[#00d2ff] border border-slate-700"
                >
                  <UnifiedIcon
                    name={st.icon || 'Zap'}
                    size={14}
                    className="p-1 border-0 bg-transparent shadow-none"
                  />
                  <span>Ikona: {st.icon || 'Zap'}</span>
                </button>
              </div>
              <input
                type="text"
                value={st.step || ''}
                onChange={(e) => {
                  const nextSteps = [...activeSlide.steps];
                  nextSteps[idx] = { ...nextSteps[idx], step: e.target.value };
                  onUpdateSlide({ steps: nextSteps });
                }}
                placeholder={`KROK ${idx + 1}`}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-[#00d2ff] font-bold"
              />
              <input
                type="text"
                value={st.title || ''}
                onChange={(e) => {
                  const nextSteps = [...activeSlide.steps];
                  nextSteps[idx] = { ...nextSteps[idx], title: e.target.value };
                  onUpdateSlide({ steps: nextSteps });
                }}
                placeholder="Název kroku"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
              />
              <textarea
                rows={2}
                value={st.text || ''}
                onChange={(e) => {
                  const nextSteps = [...activeSlide.steps];
                  nextSteps[idx] = { ...nextSteps[idx], text: e.target.value };
                  onUpdateSlide({ steps: nextSteps });
                }}
                placeholder="Popis kroku"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
              />
            </div>
          ))}
        </div>
      )}

      {activeSlide.type === 'summary' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold uppercase text-[#00d2ff]">
            Boxy shrnutí (3 sloupce):
          </div>
          {(activeSlide.boxes || []).map((box, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Box #{idx + 1}</span>
                <button
                  onClick={() =>
                    onOpenIconPicker((selectedIcon) => {
                      const nextBoxes = [...activeSlide.boxes];
                      nextBoxes[idx] = { ...nextBoxes[idx], icon: selectedIcon };
                      onUpdateSlide({ boxes: nextBoxes });
                    })
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-[#00d2ff]/20 text-xs text-[#00d2ff] border border-slate-700"
                >
                  <UnifiedIcon
                    name={box.icon || 'CheckCircle'}
                    size={14}
                    className="p-1 border-0 bg-transparent shadow-none"
                  />
                  <span>Ikona: {box.icon || 'CheckCircle'}</span>
                </button>
              </div>
              <input
                type="text"
                value={box.title || ''}
                onChange={(e) => {
                  const nextBoxes = [...activeSlide.boxes];
                  nextBoxes[idx] = { ...nextBoxes[idx], title: e.target.value };
                  onUpdateSlide({ boxes: nextBoxes });
                }}
                placeholder="Nadpis boxu"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-bold"
              />
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">
                  Poznatky (každý řádek = 1 bod):
                </label>
                <textarea
                  rows={3}
                  value={(box.items || []).join('\n')}
                  onChange={(e) => {
                    const nextBoxes = [...activeSlide.boxes];
                    nextBoxes[idx] = { ...nextBoxes[idx], items: e.target.value.split('\n') };
                    onUpdateSlide({ boxes: nextBoxes });
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeSlide.type === 'kahoot' && (
        <div className="space-y-4 pt-2 border-t border-slate-800">
          <div>
            <label className="block text-xs font-bold text-[#00d2ff] mb-1">
              Odkaz na Kahoot (URL)
            </label>
            <input
              type="url"
              value={activeSlide.kahootUrl || ''}
              onChange={(e) => onUpdateSlide({ kahootUrl: e.target.value })}
              placeholder="https://create.kahoot.it/details/..."
              className="w-full bg-slate-900 border border-[#00d2ff]/40 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00d2ff]"
            />
          </div>

          {activeSlide.question && (
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">
                  Volitelná kontrolní otázka:
                </span>
                <button
                  onClick={() => onUpdateSlide({ question: '', options: [], correctIndex: 0 })}
                  className="text-[11px] font-bold text-rose-400 hover:underline"
                >
                  Odebrat otázku
                </button>
              </div>
              <textarea
                rows={2}
                value={activeSlide.question || ''}
                onChange={(e) => onUpdateSlide({ question: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
              <div className="text-xs font-bold text-slate-400">
                Možnosti odpovědí (zaškrtněte správnou):
              </div>
              {(activeSlide.options || []).map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOpt"
                    checked={Number(activeSlide.correctIndex) === idx}
                    onChange={() => onUpdateSlide({ correctIndex: idx })}
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const nextOpts = [...activeSlide.options];
                      nextOpts[idx] = e.target.value;
                      onUpdateSlide({ options: nextOpts });
                    }}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
