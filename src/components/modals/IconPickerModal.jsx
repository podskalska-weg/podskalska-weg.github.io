import React from 'react';
import { X } from 'lucide-react';
import { ICON_CATEGORIES, UnifiedIcon } from '../../utils/icons';

export function IconPickerModal({ onSelect, onClose }) {
  if (!onSelect) return null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Vyberte sjednocenou ikonu</h3>
            <p className="text-xs text-slate-400">
              Všechny ikony automaticky dostanou jednotný azurový vzhled vaší prezentace
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto space-y-6 pr-2">
          {ICON_CATEGORIES.map((cat) => (
            <div key={cat.name}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#00d2ff] mb-3">
                {cat.name}
              </h4>
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-2.5">
                {cat.icons.map((iconName) => (
                  <button
                    key={iconName}
                    onClick={() => {
                      onSelect(iconName);
                      onClose();
                    }}
                    className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-800/70 hover:bg-[#00d2ff]/20 border border-slate-700 hover:border-[#00d2ff] transition group"
                    title={iconName}
                  >
                    <UnifiedIcon
                      name={iconName}
                      size={22}
                      className="p-2 border-0 bg-transparent shadow-none"
                    />
                    <span className="text-[10px] text-slate-400 group-hover:text-white mt-1 truncate w-full text-center">
                      {iconName}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
