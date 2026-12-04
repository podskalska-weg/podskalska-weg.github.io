import React from 'react';
import { Save, TriangleAlert } from 'lucide-react';

export function UnsavedChangesBar({ unsavedChanges, onDiscard, onOpenConfirm }) {
  if (!unsavedChanges.length) return null;

  return (
    <div className="sticky top-0 z-40 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 text-slate-950 px-4 sm:px-8 py-2.5 shadow-2xl border-b border-amber-300">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-extrabold text-xs sm:text-sm">
          <TriangleAlert size={18} />
          <span>
            Máte {unsavedChanges.length} neuložených změn ({unsavedChanges[0]}
            {unsavedChanges.length > 1 ? ` + ${unsavedChanges.length - 1} dalších` : ''})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onDiscard}
            className="px-3 py-1.5 rounded-lg bg-slate-950/20 hover:bg-slate-950/30 text-slate-950 font-bold text-xs transition"
          >
            Zahodit změny
          </button>
          <button
            onClick={onOpenConfirm}
            className="px-4 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg transition"
          >
            <Save size={15} className="text-[#00d2ff]" />
            <span>Zkontrolovat a uložit do Firebase</span>
          </button>
        </div>
      </div>
    </div>
  );
}
