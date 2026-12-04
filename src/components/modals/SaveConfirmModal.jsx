import React from 'react';
import { CircleCheck, X } from 'lucide-react';
import { UnifiedIcon } from '../../utils/icons';

export function SaveConfirmModal({
  isOpen,
  unsavedChanges,
  saveNote,
  setSaveNote,
  isSaving,
  onClose,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <UnifiedIcon name="Save" size={22} />
            <div>
              <h3 className="text-xl font-extrabold text-white">Potvrdit uložení do databáze</h3>
              <p className="text-xs text-slate-400">
                Před zápisem se automaticky vytvoří záložní kopie předchozího stavu
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
            Přehled změn k uložení ({unsavedChanges.length}):
          </div>
          <div className="max-h-48 overflow-y-auto bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1.5">
            {unsavedChanges.map((ch, idx) => (
              <div key={idx} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                <span className="text-[#00d2ff] font-bold">•</span>
                <span>{ch}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Poznámka k této verzi zálohy (volitelné):
          </label>
          <input
            type="text"
            value={saveNote}
            onChange={(e) => setSaveNote(e.target.value)}
            placeholder="Např. Hodina 1.D – Kahoot Sítě + zapsané jedničky"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00d2ff]"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            disabled={isSaving}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm transition"
          >
            Zrušit
          </button>
          <button
            onClick={onConfirm}
            disabled={isSaving}
            className="px-5 py-2.5 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] disabled:opacity-50 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg transition"
          >
            <CircleCheck size={17} />
            <span>{isSaving ? 'Ukládám...' : 'Potvrdit a uložit do Firebase'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
