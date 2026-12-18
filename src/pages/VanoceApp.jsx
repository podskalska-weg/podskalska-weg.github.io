import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Trophy,
  Zap,
  Crosshair,
  LayoutGrid,
  LayoutDashboard,
  Brain,
  BookOpen,
  Hash,
  Eye,
  Keyboard,
  CircleDot,
  Globe,
  KeyRound,
  Newspaper,
  Upload,
  Trash2,
  Maximize2,
  Minimize2,
  Lock,
  Unlock,
  LogIn,
  LogOut,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from 'firebase/auth';
import { db, auth, TEACHER_EMAIL, DEV_BYPASS_AUTH } from '../config/firebase';

const ROOMS = ['1.C', '1.D'];

const GAMES = [
  {
    id: 'reaction',
    name: 'Reaction Time',
    subtitle: 'Human Benchmark – Lidský ping',
    icon: Zap,
    unit: 'ms',
    sort: 'asc',
    placeholder: 'např. 195',
    hint: 'Zadej průměr z 5 pokusů v milisekundách (nižší = lepší).',
    url: 'https://humanbenchmark.com/tests/reactiontime',
    min: 50,
    max: 2000,
    type: 'number',
  },
  {
    id: 'aim',
    name: 'Aim Trainer',
    subtitle: 'Human Benchmark – Přesnost myší',
    icon: Crosshair,
    unit: 'ms',
    sort: 'asc',
    placeholder: 'např. 420',
    hint: 'Zadej průměrný čas na jeden terč v milisekundách (nižší = lepší).',
    url: 'https://humanbenchmark.com/tests/aim',
    min: 100,
    max: 5000,
    type: 'number',
  },
  {
    id: 'sequence',
    name: 'Sequence Memory',
    subtitle: 'Human Benchmark – Paměť sekvencí',
    icon: LayoutGrid,
    unit: 'úroveň',
    sort: 'desc',
    placeholder: 'např. 12',
    hint: 'Zadej nejvyšší dosaženou úroveň (Level).',
    url: 'https://humanbenchmark.com/tests/sequence',
    min: 1,
    max: 150,
    type: 'number',
  },
  {
    id: 'chimp',
    name: 'Chimp Test',
    subtitle: 'Human Benchmark – Šimpanzí paměť',
    icon: Brain,
    unit: 'čísel',
    sort: 'desc',
    placeholder: 'např. 10',
    hint: 'Zadej dosažené skóre (počet zapamatovaných čísel).',
    url: 'https://humanbenchmark.com/tests/chimp',
    min: 4,
    max: 40,
    type: 'number',
  },
  {
    id: 'verbal',
    name: 'Verbal Memory',
    subtitle: 'Human Benchmark – Slovní paměť',
    icon: BookOpen,
    unit: 'bodů',
    sort: 'desc',
    placeholder: 'např. 65',
    hint: 'Zadej dosažené skóre (počet správně určených slov).',
    url: 'https://humanbenchmark.com/tests/verbal-memory',
    min: 1,
    max: 2000,
    type: 'number',
  },
  {
    id: 'number',
    name: 'Number Memory',
    subtitle: 'Human Benchmark – Číselná paměť',
    icon: Hash,
    unit: 'úroveň',
    sort: 'desc',
    placeholder: 'např. 11',
    hint: 'Zadej nejvyšší dosaženou úroveň (počet cifer).',
    url: 'https://humanbenchmark.com/tests/number-memory',
    min: 1,
    max: 50,
    type: 'number',
  },
  {
    id: 'visual',
    name: 'Visual Memory',
    subtitle: 'Human Benchmark – Vizuální paměť',
    icon: Eye,
    unit: 'úroveň',
    sort: 'desc',
    placeholder: 'např. 10',
    hint: 'Zadej nejvyšší dosaženou úroveň (Level).',
    url: 'https://humanbenchmark.com/tests/memory',
    min: 1,
    max: 50,
    type: 'number',
  },
  {
    id: 'typing',
    name: 'Monkeytype',
    subtitle: 'Sprint na klávesnici (30 s, CZ)',
    icon: Keyboard,
    unit: 'WPM',
    sort: 'desc',
    placeholder: 'např. 68',
    hint: 'Zadej dosažené WPM (slov za minutu).',
    url: 'https://monkeytype.com/',
    min: 1,
    max: 300,
    type: 'number',
  },
  {
    id: 'circle',
    name: 'Dokonalý kruh',
    subtitle: 'Neal.fun – Draw a Perfect Circle',
    icon: CircleDot,
    unit: '%',
    sort: 'desc',
    placeholder: 'např. 96.4',
    hint: 'Zadej nejlepší procenta přesnosti (lze i s desetinnou tečkou).',
    url: 'https://neal.fun/perfect-circle/',
    min: 1,
    max: 100,
    type: 'number',
  },
  {
    id: 'wiki',
    name: 'Wiki Speedrun',
    subtitle: 'Česká Wikipedie – co nejméně kliků',
    icon: Globe,
    unit: 'kliků',
    sort: 'asc',
    placeholder: 'např. 4',
    hint: 'Zadej počet kliknutí a do poznámky trasu/kolo (např. Kapr → Minecraft, 42 s).',
    url: 'https://www.wiki-racing.com/cs/',
    min: 1,
    max: 200,
    type: 'number',
    allowNote: true,
    notePlaceholder: 'Kolo / čas (např. Kapr → Minecraft, 38 s)',
  },
  {
    id: 'password',
    name: 'Password Game',
    subtitle: 'Nejvyšší dosažené pravidlo',
    icon: KeyRound,
    unit: 'pravidlo',
    sort: 'desc',
    placeholder: 'např. 14',
    hint: 'Kolikáté pravidlo se ti podařilo splnit?',
    url: 'https://neal.fun/password-game/',
    min: 1,
    max: 35,
    type: 'number',
  },
  {
    id: 'meme',
    name: 'F12 Fake News',
    subtitle: 'Meme soutěž – úprava webu přes F12',
    icon: Newspaper,
    unit: '',
    sort: 'newest',
    hint: 'Pravidla: žádné skutečné osoby ze školy, bez politiky a vulgarit. Čistý absurdní humor!',
    type: 'image',
  },
];

function sortGameEntries(list, sortType) {
  if (sortType === 'asc') {
    return [...list].sort((a, b) => Number(a.score) - Number(b.score));
  }
  if (sortType === 'desc') {
    return [...list].sort((a, b) => Number(b.score) - Number(a.score));
  }
  return [...list].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
}

function compressImage(file, maxWidth = 1100, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Nepodařilo se přečíst obrázek.'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Neplatný formát obrázku.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length > 750_000) {
          canvas.width = Math.round(w * 0.7);
          canvas.height = Math.round(h * 0.7);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          dataUrl = canvas.toDataURL('image/jpeg', 0.55);
        }
        resolve(dataUrl);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export function VanoceApp() {
  const [activeGameId, setActiveGameId] = useState('reaction');
  const [room, setRoom] = useState('1.C');
  const [projectorMode, setProjectorMode] = useState(false);
  const [wallMode, setWallMode] = useState(false);
  const [wallLimit, setWallLimit] = useState(3);

  const [entries, setEntries] = useState([]);
  const [submissionsLocked, setSubmissionsLocked] = useState(false);

  const [user, setUser] = useState(null);
  const isTeacher = useMemo(() => {
    if (DEV_BYPASS_AUTH) return true;
    if (!user) return false;
    if (!TEACHER_EMAIL) return true;
    return user.email?.toLowerCase() === TEACHER_EMAIL.toLowerCase();
  }, [user]);

  const [playerName, setPlayerName] = useState('');
  const [scoreValue, setScoreValue] = useState('');
  const [note, setNote] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const fileInputRef = useRef(null);

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeGame = GAMES.find((g) => g.id === activeGameId) || GAMES[0];

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  useEffect(() => {
    if (!db) return;
    const unsubEntries = onSnapshot(collection(db, 'vanoce_entries'), (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEntries(list);
    });
    const unsubCfg = onSnapshot(doc(db, 'vanoce_config', 'settings'), (snap) => {
      if (snap.exists()) {
        setSubmissionsLocked(Boolean(snap.data().locked));
      }
    });
    return () => {
      unsubEntries();
      unsubCfg();
    };
  }, []);

  // Předpočítané seřazené výsledky pro všechny hry v aktuální třídě
  const entriesByGame = useMemo(() => {
    const map = {};
    for (const g of GAMES) {
      const base = entries.filter((e) => e.gameId === g.id && e.room === room);
      map[g.id] = sortGameEntries(base, g.sort);
    }
    return map;
  }, [entries, room]);

  const filteredEntries = entriesByGame[activeGameId] || [];
  const memeEntries = entriesByGame.meme || [];

  useEffect(() => {
    if (lightboxIndex === null || memeEntries.length === 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % memeEntries.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + memeEntries.length) % memeEntries.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, memeEntries.length]);

  const showStatus = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showStatus('err', 'Vyber prosím obrázek (PNG, JPG, WebP).');
      return;
    }
    try {
      const compressed = await compressImage(file);
      setImagePreview(compressed);
    } catch (err) {
      showStatus('err', err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!db) return;
    if (submissionsLocked && !isTeacher) {
      showStatus('err', 'Odesílání je momentálně pozastaveno učitelem.');
      return;
    }

    const cleanName = playerName.trim().slice(0, 32);
    if (!cleanName) {
      showStatus('err', 'Zadej své jméno nebo přezdívku.');
      return;
    }

    if (activeGame.type === 'number') {
      const parsed = parseFloat(String(scoreValue).replace(',', '.'));
      if (Number.isNaN(parsed) || parsed < activeGame.min || parsed > activeGame.max) {
        showStatus(
          'err',
          `Zadej platné číslo v rozsahu ${activeGame.min} až ${activeGame.max}.`
        );
        return;
      }

      setIsSubmitting(true);
      try {
        await addDoc(collection(db, 'vanoce_entries'), {
          gameId: activeGameId,
          room,
          name: cleanName,
          score: parsed,
          note: note.trim().slice(0, 80),
          createdAt: serverTimestamp(),
          createdAtMs: Date.now(),
        });
        setScoreValue('');
        setNote('');
        showStatus('ok', 'Výsledek zapsán na tabuli!');
      } catch (err) {
        showStatus('err', 'Chyba při odesílání: ' + err.message);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      if (!imagePreview) {
        showStatus('err', 'Nahraj prosím screenshot svého Fake News memu.');
        return;
      }
      setIsSubmitting(true);
      try {
        await addDoc(collection(db, 'vanoce_entries'), {
          gameId: activeGameId,
          room,
          name: cleanName,
          caption: note.trim().slice(0, 120),
          imageData: imagePreview,
          createdAt: serverTimestamp(),
          createdAtMs: Date.now(),
        });
        setNote('');
        setImagePreview('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        showStatus('ok', 'Meme úspěšně nahrán do galerie!');
      } catch (err) {
        showStatus('err', 'Chyba při nahrávání: ' + err.message);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleDeleteEntry = async (id) => {
    if (!isTeacher) return;
    try {
      await deleteDoc(doc(db, 'vanoce_entries', id));
    } catch (err) {
      showStatus('err', 'Nepodařilo se smazat záznam: ' + err.message);
    }
  };

  const handleClearCategory = async () => {
    if (!isTeacher) return;
    if (
      !window.confirm(
        `Opravdu smazat všech ${filteredEntries.length} záznamů v kategorii „${activeGame.name}“ (${room})?`
      )
    ) {
      return;
    }
    const batch = writeBatch(db);
    filteredEntries.forEach((item) => {
      batch.delete(doc(db, 'vanoce_entries', item.id));
    });
    await batch.commit();
    showStatus('ok', 'Kategorie byla vyčištěna.');
  };

  const toggleLock = async () => {
    if (!isTeacher) return;
    await setDoc(doc(db, 'vanoce_config', 'settings'), { locked: !submissionsLocked });
  };

  const handleTeacherLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      showStatus('err', 'Přihlášení zrušeno nebo selhalo.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col">
      {/* Horní lišta */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-4 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-[#00d2ff]/20 border border-[#00d2ff]/40 flex items-center justify-center text-lg">
              🎄
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-2">
                Vánoční IT Soutěž
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  LIVE
                </span>
              </h1>
              {!wallMode && (
                <p className="text-xs text-slate-400">
                  Výsledky se propisují na projektor v reálném čase
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Přepínač třídy (jen 1.C a 1.D) */}
            <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
              {ROOMS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRoom(r)}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition ${
                    room === r
                      ? 'bg-[#00d2ff] text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Přepínač TOP 3 / TOP 5 (jen v režimu Tabule) */}
            {wallMode && (
              <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                {[3, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setWallLimit(n)}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold transition ${
                      wallLimit === n
                        ? 'bg-emerald-400 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    TOP {n}
                  </button>
                ))}
              </div>
            )}

            {/* Režim Tabule (všechny žebříčky najednou) */}
            <button
              onClick={() => {
                setWallMode((w) => !w);
                setProjectorMode(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                wallMode
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                  : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-emerald-400'
              }`}
            >
              <LayoutDashboard size={15} />
              {wallMode ? 'Zpět na hry' : 'Tabule (vše)'}
            </button>

            {/* Režim projektoru (jedna hra) */}
            {!wallMode && (
              <button
                onClick={() => setProjectorMode((p) => !p)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  projectorMode
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-[#00d2ff]'
                }`}
              >
                {projectorMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                {projectorMode ? 'Ukončit projektor' : 'Režim projektoru'}
              </button>
            )}

            {/* Učitelské akce */}
            {isTeacher ? (
              <>
                <button
                  onClick={toggleLock}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    submissionsLocked
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-slate-900 text-emerald-300 border-emerald-500/30'
                  }`}
                  title="Zamknout/odemknout odesílání výsledků"
                >
                  {submissionsLocked ? <Lock size={14} /> : <Unlock size={14} />}
                  {submissionsLocked ? 'Zamčeno' : 'Otevřeno'}
                </button>
                <button
                  onClick={() => signOut(auth)}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                  title="Odhlásit učitele"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <button
                onClick={handleTeacherLogin}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 hover:text-white"
                title="Přihlášení učitele pro správu výsledků"
              >
                <LogIn size={14} />
                Učitel
              </button>
            )}
          </div>
        </div>
      </header>

      {/* REŽIM TABULE: Všechny žebříčky najednou */}
      {wallMode ? (
        <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 sm:p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {GAMES.map((game) => {
              const Icon = game.icon;
              const list = entriesByGame[game.id] || [];
              const medals = ['🥇', '🥈', '🥉', '4.', '5.'];

              return (
                <div
                  key={game.id}
                  className="bg-slate-900/85 border border-slate-800 rounded-2xl p-3.5 flex flex-col shadow-lg"
                >
                  <button
                    onClick={() => {
                      setActiveGameId(game.id);
                      setWallMode(false);
                      setProjectorMode(true);
                    }}
                    className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-800/90 text-left group"
                    title="Rozbalit tuto kategorii na celý projektor"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#00d2ff]/15 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff] shrink-0">
                        <Icon size={15} />
                      </div>
                      <span className="font-extrabold text-sm text-white group-hover:text-[#00d2ff] transition truncate">
                        {game.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-950 text-slate-400 shrink-0">
                      {list.length}
                    </span>
                  </button>

                  {list.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center py-6 text-xs text-slate-600">
                      Zatím bez záznamu
                    </div>
                  ) : game.type === 'number' ? (
                    <div className="space-y-1.5 flex-1">
                      {list.slice(0, wallLimit).map((item, idx) => (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg ${
                            idx === 0
                              ? 'bg-amber-400/15 border border-amber-400/30'
                              : idx === 1
                              ? 'bg-slate-400/10 border border-slate-700/60'
                              : idx === 2
                              ? 'bg-orange-500/10 border border-orange-500/20'
                              : 'bg-slate-950/50'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-5 text-center text-sm shrink-0 font-bold text-slate-400">
                              {medals[idx]}
                            </span>
                            <span className="text-sm font-bold text-slate-100 truncate">
                              {item.name}
                            </span>
                          </div>
                          <span className="font-mono font-black text-sm text-[#00d2ff] shrink-0">
                            {item.score}{' '}
                            <span className="text-[10px] font-sans font-semibold text-slate-400">
                              {game.unit}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Mini náhled posledních Fake News memů */
                    <div className="grid grid-cols-2 gap-2 flex-1">
                      {list.slice(0, 4).map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setLightboxIndex(idx)}
                          className="relative aspect-video rounded-lg overflow-hidden border border-slate-700 hover:border-[#00d2ff] bg-black group"
                          title={`${item.caption || 'Meme'} – ${item.name}`}
                        >
                          <img
                            src={item.imageData}
                            alt={item.caption || item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-1.5 py-0.5 text-[10px] font-bold text-white truncate">
                            {item.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      ) : (
        <>
          {/* Záložky her */}
          <nav className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-3">
            <div className="max-w-7xl mx-auto flex flex-wrap gap-2">
              {GAMES.map((game) => {
                const Icon = game.icon;
                const active = game.id === activeGameId;
                const count = (entriesByGame[game.id] || []).length;
                return (
                  <button
                    key={game.id}
                    onClick={() => {
                      setActiveGameId(game.id);
                      setLightboxIndex(null);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition border ${
                      active
                        ? 'bg-[#00d2ff]/15 text-[#00d2ff] border-[#00d2ff]/50 shadow-lg shadow-[#00d2ff]/10'
                        : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <Icon size={15} />
                    <span>{game.name}</span>
                    <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-950/70 text-slate-400">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Hlavní obsah */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Levý panel: Formulář pro žáky */}
            {!projectorMode && (
              <section className="lg:col-span-4 space-y-4">
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-white">{activeGame.name}</h2>
                      <p className="text-xs text-slate-400">{activeGame.subtitle}</p>
                    </div>
                    {activeGame.url && (
                      <a
                        href={activeGame.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#00d2ff]/15 hover:bg-[#00d2ff]/25 text-[#00d2ff] text-xs font-bold border border-[#00d2ff]/30 shrink-0"
                      >
                        Otevřít hru
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/60 border border-slate-800 rounded-xl p-3 mb-4">
                    {activeGame.hint}
                  </p>

                  {submissionsLocked && !isTeacher ? (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-sm text-center font-semibold">
                      🔒 Odesílání výsledků je teď zamčené učitelem.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">
                          Tvoje jméno / přezdívka ({room})
                        </label>
                        <input
                          type="text"
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                          placeholder="např. Honza K."
                          maxLength={32}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-[#00d2ff] outline-none text-sm"
                        />
                      </div>

                      {activeGame.type === 'number' ? (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Výsledek ({activeGame.unit})
                            </label>
                            <input
                              type="number"
                              step="any"
                              value={scoreValue}
                              onChange={(e) => setScoreValue(e.target.value)}
                              placeholder={activeGame.placeholder}
                              required
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-[#00d2ff] outline-none text-sm font-mono"
                            />
                          </div>

                          {activeGame.allowNote && (
                            <div>
                              <label className="block text-xs font-bold text-slate-400 mb-1">
                                Poznámka (volitelné)
                              </label>
                              <input
                                type="text"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder={activeGame.notePlaceholder}
                                maxLength={80}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-[#00d2ff] outline-none text-sm"
                              />
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Vtipný titulek / popisek
                            </label>
                            <input
                              type="text"
                              value={note}
                              onChange={(e) => setNote(e.target.value)}
                              placeholder="např. Alza prodává RTX 5090 za 49 Kč"
                              maxLength={120}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-[#00d2ff] outline-none text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Screenshot (PNG / JPG)
                            </label>
                            <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-700 hover:border-[#00d2ff] bg-slate-950/60 cursor-pointer transition">
                              <Upload size={22} className="text-[#00d2ff]" />
                              <span className="text-xs text-slate-300 font-semibold">
                                {imagePreview ? 'Změnit obrázek' : 'Klikni a vyber screenshot'}
                              </span>
                              <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                              />
                            </label>
                            {imagePreview && (
                              <img
                                src={imagePreview}
                                alt="Náhled"
                                className="mt-3 rounded-xl border border-slate-700 max-h-48 w-full object-contain bg-black"
                              />
                            )}
                          </div>
                        </>
                      )}

                      {statusMsg && (
                        <div
                          className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold ${
                            statusMsg.type === 'ok'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {statusMsg.type === 'ok' ? (
                            <CheckCircle2 size={16} />
                          ) : (
                            <AlertCircle size={16} />
                          )}
                          <span>{statusMsg.text}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] disabled:opacity-50 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition"
                      >
                        <Send size={16} />
                        {isSubmitting ? 'Odesílám...' : 'Odeslat na tabuli'}
                      </button>
                    </form>
                  )}
                </div>
              </section>
            )}

            {/* Pravý panel: Živý žebříček / Galerie memů */}
            <section className={projectorMode ? 'lg:col-span-12' : 'lg:col-span-8'}>
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <Trophy className="text-amber-400" size={projectorMode ? 28 : 22} />
                    <h2 className={`${projectorMode ? 'text-2xl' : 'text-xl'} font-extrabold`}>
                      {activeGame.name}{' '}
                      <span className="text-slate-400 font-semibold text-base">
                        ({room})
                      </span>
                    </h2>
                  </div>

                  {isTeacher && filteredEntries.length > 0 && (
                    <button
                      onClick={handleClearCategory}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold"
                    >
                      <Trash2 size={14} />
                      Vyčistit kategorii
                    </button>
                  )}
                </div>

                {filteredEntries.length === 0 ? (
                  <div className="py-16 text-center text-slate-500">
                    <p className="text-base font-semibold mb-1">Zatím žádné výsledky</p>
                    <p className="text-xs">Buď první a zapiš své skóre!</p>
                  </div>
                ) : activeGame.type === 'number' ? (
                  <div className="space-y-4">
                    {/* Pódium TOP 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                      {filteredEntries.slice(0, 3).map((item, idx) => {
                        const medals = ['🥇', '🥈', '🥉'];
                        const styles = [
                          'border-amber-400/50 bg-amber-400/10',
                          'border-slate-400/40 bg-slate-400/10',
                          'border-orange-500/40 bg-orange-500/10',
                        ];
                        return (
                          <div
                            key={item.id}
                            className={`rounded-2xl border p-4 relative ${styles[idx]}`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-2xl">{medals[idx]}</span>
                              {isTeacher && (
                                <button
                                  onClick={() => handleDeleteEntry(item.id)}
                                  className="text-slate-400 hover:text-rose-400 p-1"
                                  title="Smazat záznam"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                            <div
                              className={`${
                                projectorMode ? 'text-xl' : 'text-base'
                              } font-extrabold truncate`}
                            >
                              {item.name}
                            </div>
                            <div
                              className={`${
                                projectorMode ? 'text-3xl' : 'text-2xl'
                              } font-mono font-black text-[#00d2ff] mt-1`}
                            >
                              {item.score}{' '}
                              <span className="text-sm font-sans text-slate-300">
                                {activeGame.unit}
                              </span>
                            </div>
                            {item.note && (
                              <div className="text-xs text-slate-300 mt-1 truncate">
                                {item.note}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Zbytek žebříčku */}
                    {filteredEntries.length > 3 && (
                      <div className="divide-y divide-slate-800/80 border border-slate-800 rounded-xl overflow-hidden">
                        {filteredEntries.slice(3).map((item, idx) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between px-4 py-3 bg-slate-950/40 hover:bg-slate-800/40 transition"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-7 text-center font-mono text-sm font-bold text-slate-500">
                                #{idx + 4}
                              </span>
                              <div className="min-w-0">
                                <div
                                  className={`${
                                    projectorMode ? 'text-lg' : 'text-sm'
                                  } font-bold truncate`}
                                >
                                  {item.name}
                                </div>
                                {item.note && (
                                  <div className="text-xs text-slate-400 truncate">
                                    {item.note}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span
                                className={`${
                                  projectorMode ? 'text-xl' : 'text-base'
                                } font-mono font-bold text-[#00d2ff]`}
                              >
                                {item.score}{' '}
                                <span className="text-xs font-sans text-slate-400">
                                  {activeGame.unit}
                                </span>
                              </span>
                              {isTeacher && (
                                <button
                                  onClick={() => handleDeleteEntry(item.id)}
                                  className="text-slate-500 hover:text-rose-400 p-1"
                                  title="Smazat záznam"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Galerie Fake News memů */
                  <div
                    className={`grid gap-4 ${
                      projectorMode
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {filteredEntries.map((item, idx) => (
                      <div
                        key={item.id}
                        className="group rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/70 flex flex-col"
                      >
                        <button
                          onClick={() => setLightboxIndex(idx)}
                          className="relative aspect-video bg-black overflow-hidden"
                        >
                          <img
                            src={item.imageData}
                            alt={item.caption || item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <span className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/70 text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition">
                            Zvětšit na projektor
                          </span>
                        </button>
                        <div className="p-3.5 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-white truncate">
                              {item.caption || 'Bez titulku'}
                            </div>
                            <div className="text-xs text-[#00d2ff] font-semibold mt-0.5">
                              Autor: {item.name}
                            </div>
                          </div>
                          {isTeacher && (
                            <button
                              onClick={() => handleDeleteEntry(item.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 shrink-0"
                              title="Smazat meme"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </main>
        </>
      )}

      {/* Fullscreen Lightbox pro promítání Fake News memů */}
      {lightboxIndex !== null && memeEntries[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white"
          >
            <X size={24} />
          </button>

          {memeEntries.length > 1 && (
            <>
              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + memeEntries.length) % memeEntries.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % memeEntries.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <img
            src={memeEntries[lightboxIndex].imageData}
            alt={memeEntries[lightboxIndex].caption || ''}
            className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl border border-slate-800 shadow-2xl"
          />
          <div className="mt-4 text-center">
            <div className="text-xl font-extrabold text-white">
              {memeEntries[lightboxIndex].caption || 'Fake News Meme'}
            </div>
            <div className="text-sm text-[#00d2ff] font-bold mt-1">
              Autor: {memeEntries[lightboxIndex].name} • ({lightboxIndex + 1} /{' '}
              {memeEntries.length})
            </div>
          </div>
        </div>
      )}
    </div>
  );
}