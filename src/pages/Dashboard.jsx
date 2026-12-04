import React, { useState } from 'react';
import {
  Copy,
  Download,
  FileText,
  PenLine,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { UnifiedIcon } from '../utils/icons';
import { DEFAULT_CATEGORIES } from '../utils/slideTemplates';

export function Dashboard({
  presentations,
  resources,
  onCreatePresentation,
  onOpenAiGenerator,
  onStartPresentation,
  onOpenEditor,
  onDuplicatePresentation,
  onDeletePresentation,
  onExportPdf,
  onExportPptx,
  exportingPptxId,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Vše');

  const extraCategories = Array.from(
    new Set(presentations.map((p) => p.category).filter((c) => c && !DEFAULT_CATEGORIES.includes(c)))
  );
  const categories = [...DEFAULT_CATEGORIES, ...extraCategories];

  const filteredPresentations = presentations.filter((p) => {
    const matchesCategory = selectedCategory === 'Vše' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (p.title || '').toLowerCase().includes(q) || (p.subtitle || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-10">
      {/* Hero sekce */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-[#0f172a] to-slate-900 border border-slate-800 p-6 sm:p-10 overflow-hidden shadow-2xl">
        <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#00d2ff]/15 blur-3xl" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d2ff]/15 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles size={14} /> Jednotný design & sjednocené ikony
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Výukové prezentace a materiály pro SŠ
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Všechny vaše prezentace v jednotném tmavém stylu s azurovými ikonami. Můžete je
              rovnou promítat na tabuli v režimu 16:9, upravovat texty, exportovat do PDF/PPTX nebo
              vkládat vlastní obrázky.
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              onClick={onCreatePresentation}
              className="px-5 py-3 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(0,210,255,0.3)] transition"
            >
              <Plus size={18} />
              <span>Nová prezentace</span>
            </button>
            <button
              onClick={onOpenAiGenerator}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center gap-2 border border-slate-700 transition"
            >
              <Sparkles size={18} className="text-[#00d2ff]" />
              <span>Vygenerovat přes AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filtry a vyhledávání */}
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
            placeholder="Hledat prezentaci (např. RAM, Linux)..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00d2ff]"
          />
        </div>
      </div>

      {/* Karty prezentací */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPresentations.map((deck) => {
          const isExportingThis = exportingPptxId === deck.id;
          return (
            <div
              key={deck.id}
              className="group bg-slate-900/75 hover:bg-slate-900 border border-slate-800 hover:border-[#00d2ff]/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <UnifiedIcon name={deck.icon || 'Cpu'} size={28} />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
                        {deck.category} • {deck.slides.length} slajdů
                      </span>
                      <h3 className="text-xl font-extrabold text-white group-hover:text-[#00d2ff] transition">
                        {deck.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onDuplicatePresentation(deck)}
                      title="Duplikovat prezentaci"
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={() => onDeletePresentation(deck.id)}
                      title="Smazat prezentaci"
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-5">{deck.subtitle}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {deck.slides.slice(1, 6).map((s, idx) => (
                    <span
                      key={idx}
                      onClick={() => onStartPresentation(deck.id, idx + 1)}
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

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onStartPresentation(deck.id, 0)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-[0_0_20px_rgba(0,210,255,0.2)]"
                >
                  <Play size={16} fill="currentColor" />
                  <span>Spustit</span>
                </button>
                <button
                  onClick={() => onOpenEditor(deck.id)}
                  className="py-2.5 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <PenLine size={15} />
                  <span>Upravit</span>
                </button>
                {onExportPdf && (
                  <button
                    onClick={() => onExportPdf(deck)}
                    title="Exportovat do PDF (16:9)"
                    className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-[#00d2ff] font-semibold text-xs flex items-center gap-1 border border-slate-800 transition"
                  >
                    <Download size={14} />
                    <span>PDF</span>
                  </button>
                )}
                {onExportPptx && (
                  <button
                    disabled={Boolean(exportingPptxId)}
                    onClick={() => onExportPptx(deck)}
                    title="Exportovat do PowerPointu (.pptx)"
                    className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-50 text-amber-300 font-semibold text-xs flex items-center gap-1 border border-amber-400/25 transition"
                  >
                    <FileText size={14} />
                    <span>{isExportingThis ? '...' : 'PPTX'}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Doplňkové materiály */}
      <div className="pt-6 border-t border-slate-800">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Doplňkové materiály, taháky a cvičení do hodin
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Rychlé podklady a aktivity navazující na prezentace
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {resources.map((res) => (
            <div
              key={res.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#00d2ff] uppercase mb-2">
                  <span>{res.category}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{res.type}</span>
                </div>
                <h4 className="font-bold text-white text-base mb-2">{res.title}</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {res.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
