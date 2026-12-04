import React from 'react';
import {
  Download,
  History,
  RefreshCw,
  RotateCcw,
  TriangleAlert,
  Upload,
} from 'lucide-react';
import { UnifiedIcon } from '../utils/icons';

export function HistoryBackups({
  cloudStatus,
  projectId,
  isSaving,
  backupsList,
  isLoadingBackups,
  restoringBackupId,
  onSeedDatabase,
  onExportAllData,
  onRefreshBackups,
  onRestoreBackup,
}) {
  return (
    <main className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-8">
      {/* Stav připojení k Firebase */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <UnifiedIcon
              name={cloudStatus.connected ? 'Cloud' : 'CloudOff'}
              size={28}
              variant={cloudStatus.connected ? 'emerald' : 'amber'}
            />
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                {cloudStatus.connected
                  ? 'Firebase Cloud Firestore je aktivní'
                  : 'Připojení k Firebase databázi'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                {cloudStatus.connected
                  ? `Projekt: ${projectId} • Automatické zálohování před každým uložením`
                  : 'Doplňte konfigurační klíče svého Firebase projektu do souboru src/config/firebase.js'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {cloudStatus.connected && (
              <button
                onClick={onSeedDatabase}
                disabled={isSaving}
                className="px-4 py-2.5 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
              >
                <Upload size={16} />
                <span>
                  {cloudStatus.needsInit
                    ? 'Nahrát výchozí data do prázdné DB'
                    : 'Přepsat DB výchozími daty'}
                </span>
              </button>
            )}
            <button
              onClick={onExportAllData}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 border border-slate-700 transition"
            >
              <Download size={16} className="text-[#00d2ff]" />
              <span>Stáhnout offline .json</span>
            </button>
          </div>
        </div>

        {!cloudStatus.configured && (
          <div className="bg-amber-500/10 border border-amber-500/40 rounded-2xl p-5 space-y-3 text-sm text-amber-100">
            <div className="font-extrabold text-amber-300 flex items-center gap-2">
              <TriangleAlert size={18} />
              <span>Zbývá vložit klíče z Firebase Console do souboru src/config/firebase.js</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              1. Otevřete <strong>console.firebase.google.com</strong>, vytvořte projekt, zapněte{' '}
              <strong>Authentication</strong> (E-mail/heslo nebo Google) a{' '}
              <strong>Firestore Database</strong>.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              2. V nastavení projektu zkopírujte objekt{' '}
              <code className="text-[#00d2ff]">firebaseConfig</code> a vložte ho do souboru{' '}
              <code className="text-[#00d2ff]">src/config/firebase.js</code>.
            </p>
          </div>
        )}

        {cloudStatus.error && (
          <div className="bg-rose-500/15 border border-rose-500/40 rounded-2xl p-4 text-xs sm:text-sm text-rose-200">
            Chyba připojení k Firestore: {cloudStatus.error}
          </div>
        )}
      </div>

      {/* Časová osa automatických záloh */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
              <History size={22} className="text-[#00d2ff]" />
              <span>Historie verzí a automatické zálohy (posledních 25)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Při každém uložení změn se zde automaticky uloží snímek předchozího stavu. Pokud se
              spletete nebo něco smažete, jedním kliknutím se vrátíte zpět.
            </p>
          </div>
          {cloudStatus.connected && (
            <button
              onClick={onRefreshBackups}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition"
            >
              <RefreshCw size={14} />
              <span>Obnovit seznam</span>
            </button>
          )}
        </div>

        {isLoadingBackups ? (
          <div className="py-10 text-center text-slate-400 text-sm">
            Načítám historii záloh z databáze...
          </div>
        ) : backupsList.length === 0 ? (
          <div className="py-10 text-center bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 text-slate-400 text-sm">
            Zatím zde nejsou žádné uložené zálohy. První záloha vznikne automaticky ve chvíli, kdy
            provedete úpravu a kliknete na Uložit do Firebase.
          </div>
        ) : (
          <div className="space-y-3">
            {backupsList.map((bk) => {
              const formattedDate = bk.createdAtIso
                ? new Date(bk.createdAtIso).toLocaleString('cs-CZ')
                : 'Neznámý čas';
              const presCount = bk.presentations?.length || 0;
              const classesCount = bk.bonusData?.classes?.length || 0;

              return (
                <div
                  key={bk.id}
                  className="bg-slate-950/90 border border-slate-800 hover:border-[#00d2ff]/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#00d2ff]/15 text-[#00d2ff] font-mono font-bold text-xs">
                        {formattedDate}
                      </span>
                      <span className="text-xs text-slate-400">
                        Uložil: <strong className="text-slate-200">{bk.createdBy || 'učitel'}</strong>
                      </span>
                      <span className="text-xs text-slate-500">
                        • {presCount} prezentací, {classesCount} třídy
                      </span>
                    </div>
                    <div className="font-bold text-white text-sm sm:text-base">
                      {bk.summary || 'Záloha před úpravou'}
                    </div>
                    {Array.isArray(bk.changes) && bk.changes.length > 0 && (
                      <div className="text-xs text-slate-400 space-y-0.5 pt-1">
                        {bk.changes.slice(0, 4).map((c, ci) => (
                          <div key={ci}>→ {c}</div>
                        ))}
                        {bk.changes.length > 4 && (
                          <div className="text-slate-500">
                            ... a další ({bk.changes.length - 4})
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => onRestoreBackup(bk)}
                    disabled={restoringBackupId === bk.id}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-[#00d2ff] text-slate-200 hover:text-slate-950 font-extrabold text-xs flex items-center gap-2 border border-slate-700 shrink-0 transition"
                  >
                    <RotateCcw size={15} />
                    <span>
                      {restoringBackupId === bk.id ? 'Obnovuji...' : 'Obnovit tento stav'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
