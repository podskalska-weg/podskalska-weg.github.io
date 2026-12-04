import React from 'react';
import {
  Award,
  BookOpen,
  Cloud,
  CloudOff,
  Cpu,
  FileText,
  History,
  LogIn,
  LogOut,
  PenLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export function Navbar({
  view,
  setView,
  cloudStatus,
  totalPendingGrades,
  isTeacher,
  currentUser,
  onOpenLogin,
  onLogout,
}) {
  const navBtnClass = (target) =>
    `px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition ${
      view === target
        ? 'bg-[#00d2ff] text-slate-950 shadow-[0_0_20px_rgba(0,210,255,0.3)]'
        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div
          onClick={() => setView('dashboard')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.2)] group-hover:scale-105 transition">
            <Cpu size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
                ICT Výukový Portál
              </span>
              {cloudStatus.connected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <Cloud size={12} /> Firebase Live
                </span>
              ) : (
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setView('history');
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30"
                >
                  <CloudOff size={12} /> Nastavit Firebase
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Výukové prezentace, klasifikace Kahoot! a cloudové zálohy
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-2 flex-wrap">
          <button onClick={() => setView('dashboard')} className={navBtnClass('dashboard')}>
            <BookOpen size={15} />
            <span>Prezentace</span>
          </button>

          <button onClick={() => setView('editor')} className={navBtnClass('editor')}>
            <PenLine size={15} />
            <span>Editor</span>
          </button>

          <button onClick={() => setView('bonus')} className={navBtnClass('bonus')}>
            <Award size={15} />
            <span>Bonusové body</span>
            {totalPendingGrades > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black animate-pulse">
                {totalPendingGrades}
              </span>
            )}
          </button>

          <a
            href="./ukol.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-[#00d2ff] border border-slate-800"
          >
            <FileText size={15} />
            <span>Úkoly</span>
          </a>

          <button onClick={() => setView('ai-generator')} className={navBtnClass('ai-generator')}>
            <Sparkles size={15} />
            <span>AI Generátor</span>
          </button>

          <button onClick={() => setView('history')} className={navBtnClass('history')}>
            <History size={15} />
            <span>Historie & Zálohy</span>
          </button>

          {isTeacher ? (
            <button
              onClick={onLogout}
              title={`Přihlášen jako ${currentUser?.email || 'učitel'}`}
              className="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-rose-500/20 text-emerald-300 hover:text-rose-300 border border-emerald-500/30 hover:border-rose-500/40 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <ShieldCheck size={15} />
              <span className="hidden md:inline max-w-[130px] truncate">
                {currentUser?.email || 'Učitel'}
              </span>
              <LogOut size={14} />
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-[#00d2ff] text-white hover:text-slate-950 border border-slate-700 text-xs font-extrabold flex items-center gap-1.5 transition"
            >
              <LogIn size={15} />
              <span>Přihlásit se</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
