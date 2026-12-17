import React, { useState, useEffect, useCallback } from 'react';
import { CircleCheck, Cloud, Lock } from 'lucide-react';
import * as fb from './services/firebaseService';
import { INITIAL_PRESENTATIONS, INITIAL_RESOURCES, INITIAL_BONUS_DATA } from './data';
import { getTotalPendingGrades } from './utils/stats';
import {
  createBlankDeck,
  getSlideTemplateDefaults,
  mergeSlideTypeChange,
} from './utils/slideTemplates';
import { exportDeckToPptx } from './utils/exportPptx';
import { Navbar } from './components/Navbar';
import { UnsavedChangesBar } from './components/UnsavedChangesBar';
import { PresentationPlayer } from './components/PresentationPlayer';
import { PrintSlidesLayer } from './components/PrintSlidesLayer';
import { SaveConfirmModal } from './components/modals/SaveConfirmModal';
import { LoginModal } from './components/modals/LoginModal';
import { IconPickerModal } from './components/modals/IconPickerModal';
import { Dashboard } from './pages/Dashboard';
import { SlideEditor } from './pages/SlideEditor';
import { BonusTracker } from './pages/BonusTracker';
import { AiGenerator } from './pages/AiGenerator';
import { HistoryBackups } from './pages/HistoryBackups';

export function App() {
  const [isLoadingCloud, setIsLoadingCloud] = useState(true);
  const [cloudStatus, setCloudStatus] = useState({
    configured: fb.isConfigured(),
    connected: false,
    needsInit: false,
    error: null,
    lastUpdated: null,
  });

  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [presentations, setPresentations] = useState(INITIAL_PRESENTATIONS);
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [bonusData, setBonusData] = useState(INITIAL_BONUS_DATA);

  const [savedSnapshot, setSavedSnapshot] = useState({
    presentations: INITIAL_PRESENTATIONS,
    resources: INITIAL_RESOURCES,
    bonusData: INITIAL_BONUS_DATA,
  });

  const [showSaveConfirmModal, setShowSaveConfirmModal] = useState(false);
  const [saveNote, setSaveNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [backupsList, setBackupsList] = useState([]);
  const [isLoadingBackups, setIsLoadingBackups] = useState(false);
  const [restoringBackupId, setRestoringBackupId] = useState(null);

  const [view, setView] = useState('dashboard'); // 'dashboard' | 'present' | 'editor' | 'bonus' | 'ai-generator' | 'history'
  const [activeDeckId, setActiveDeckId] = useState(INITIAL_PRESENTATIONS[0]?.id || 'hw-zaklady');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const [iconPickerTarget, setIconPickerTarget] = useState(null);
  const [notification, setNotification] = useState(null);
  const [printDeck, setPrintDeck] = useState(null);
  const [exportingPptxId, setExportingPptxId] = useState(null);

  const showToast = useCallback((msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  }, []);

  useEffect(() => {
    const unsubscribe = fb.onAuthChanged((user, teacherFlag) => {
      setCurrentUser(user);
      setIsTeacher(teacherFlag);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const fetchFromFirebase = useCallback(async () => {
    if (!fb.isConfigured()) {
      setCloudStatus({
        configured: false,
        connected: false,
        needsInit: false,
        error: null,
        lastUpdated: null,
      });
      setIsLoadingCloud(false);
      return;
    }

    setIsLoadingCloud(true);
    try {
      const result = await fb.loadPortalData();
      setPresentations(result.presentations);
      setResources(result.resources);
      setBonusData(result.bonusData);
      setSavedSnapshot({
        presentations: JSON.parse(JSON.stringify(result.presentations)),
        resources: JSON.parse(JSON.stringify(result.resources)),
        bonusData: JSON.parse(JSON.stringify(result.bonusData)),
      });
      setCloudStatus({
        configured: true,
        connected: true,
        needsInit: result.needsInit,
        error: null,
        lastUpdated: result.lastUpdated || null,
      });
    } catch (err) {
      setCloudStatus({
        configured: true,
        connected: false,
        needsInit: false,
        error: err.message || 'Nepodařilo se načíst data z Firebase.',
        lastUpdated: null,
      });
    } finally {
      setIsLoadingCloud(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (cloudStatus.configured && !isTeacher) {
      setIsLoadingCloud(false);
      return;
    }
    fetchFromFirebase();
  }, [authReady, isTeacher, cloudStatus.configured, fetchFromFirebase]);

  const fetchBackupsList = useCallback(async () => {
    if (!fb.isInitialized()) return;
    setIsLoadingBackups(true);
    try {
      const items = await fb.loadBackups();
      setBackupsList(items);
    } catch (err) {
      console.error('Chyba při načítání historie záloh:', err);
    } finally {
      setIsLoadingBackups(false);
    }
  }, []);

  useEffect(() => {
    if (view === 'history' && cloudStatus.connected) {
      fetchBackupsList();
    }
  }, [view, cloudStatus.connected, fetchBackupsList]);

  const unsavedChanges = fb.computeChangesSummary(savedSnapshot, {
    presentations,
    resources,
    bonusData,
  });
  const hasUnsavedChanges = unsavedChanges.length > 0;

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const checkCanEdit = () => {
    if (!cloudStatus.configured) return true;
    if (!isTeacher) {
      setShowLoginModal(true);
      showToast('Pro ukládání změn do databáze se prosím přihlaste jako učitel.');
      return false;
    }
    return true;
  };

  const activeDeck = presentations.find((p) => p.id === activeDeckId) || presentations[0];
  const activeSlide = activeDeck?.slides[currentSlideIndex] || activeDeck?.slides[0];

  const handleConfirmSaveToFirebase = async () => {
    if (!fb.isInitialized()) {
      showToast('Firebase není nakonfigurován v souboru src/config/firebase.js');
      return;
    }
    if (!isTeacher) {
      setShowSaveConfirmModal(false);
      setShowLoginModal(true);
      return;
    }

    setIsSaving(true);
    try {
      const nextState = { presentations, resources, bonusData };
      const savedAt = await fb.savePortalDataWithBackup({
        prevState: savedSnapshot,
        nextState,
        changesList: unsavedChanges,
        customNote: saveNote,
        userEmail: currentUser?.email || 'učitel',
      });

      setSavedSnapshot({
        presentations: JSON.parse(JSON.stringify(presentations)),
        resources: JSON.parse(JSON.stringify(resources)),
        bonusData: JSON.parse(JSON.stringify(bonusData)),
      });
      setCloudStatus((prev) => ({ ...prev, needsInit: false, lastUpdated: savedAt }));
      setSaveNote('');
      setShowSaveConfirmModal(false);
      showToast('Uloženo do Firebase! Předchozí stav byl automaticky zazálohován.');
      if (view === 'history') fetchBackupsList();
    } catch (err) {
      console.error('Chyba při ukládání do Firebase:', err);
      showToast('Chyba při ukládání: ' + (err.message || 'Zkontrolujte oprávnění ve Firestore'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    if (
      !window.confirm(
        'Opravdu chcete zahodit všechny neuložené změny a vrátit se ke stavu z databáze?'
      )
    ) {
      return;
    }
    setPresentations(JSON.parse(JSON.stringify(savedSnapshot.presentations)));
    setResources(JSON.parse(JSON.stringify(savedSnapshot.resources)));
    setBonusData(JSON.parse(JSON.stringify(savedSnapshot.bonusData)));
    showToast('Neuložené změny byly zahozeny.');
  };

  const handleSeedDatabase = async () => {
    if (!isTeacher) {
      setShowLoginModal(true);
      return;
    }
    setIsSaving(true);
    try {
      const initialObj = {
        presentations: INITIAL_PRESENTATIONS,
        resources: INITIAL_RESOURCES,
        bonusData: INITIAL_BONUS_DATA,
      };
      const savedAt = await fb.savePortalDataWithBackup({
        prevState: initialObj,
        nextState: initialObj,
        changesList: ['Počáteční nahrání výchozích prezentací a bodů do databáze'],
        customNote: 'Inicializace databáze',
        userEmail: currentUser?.email || 'učitel',
      });
      setPresentations(INITIAL_PRESENTATIONS);
      setResources(INITIAL_RESOURCES);
      setBonusData(INITIAL_BONUS_DATA);
      setSavedSnapshot(JSON.parse(JSON.stringify(initialObj)));
      setCloudStatus((prev) => ({ ...prev, needsInit: false, lastUpdated: savedAt }));
      showToast('Výchozí data byla úspěšně nahrána do Firebase!');
      fetchBackupsList();
    } catch (err) {
      showToast('Chyba při inicializaci databáze: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRestoreBackup = async (backupItem) => {
    if (!isTeacher) {
      setShowLoginModal(true);
      return;
    }
    const dateLabel = backupItem.createdAtIso
      ? new Date(backupItem.createdAtIso).toLocaleString('cs-CZ')
      : 'vybrané zálohy';
    if (
      !window.confirm(
        `Opravdu chcete obnovit data ze dne ${dateLabel}?\n\nSoučasný stav bude před obnovením automaticky uložen jako nová záloha.`
      )
    ) {
      return;
    }

    setRestoringBackupId(backupItem.id);
    try {
      const currentState = { presentations, resources, bonusData };
      const savedAt = await fb.restoreBackup(
        backupItem,
        currentState,
        currentUser?.email || 'učitel'
      );
      const restoredPres = backupItem.presentations || presentations;
      const restoredRes = backupItem.resources || resources;
      const restoredBonus = backupItem.bonusData || bonusData;

      setPresentations(restoredPres);
      setResources(restoredRes);
      setBonusData(restoredBonus);
      setSavedSnapshot({
        presentations: JSON.parse(JSON.stringify(restoredPres)),
        resources: JSON.parse(JSON.stringify(restoredRes)),
        bonusData: JSON.parse(JSON.stringify(restoredBonus)),
      });
      setCloudStatus((prev) => ({ ...prev, lastUpdated: savedAt }));
      showToast(`Záloha z ${dateLabel} byla úspěšně obnovena!`);
      fetchBackupsList();
    } catch (err) {
      showToast('Chyba při obnově zálohy: ' + err.message);
    } finally {
      setRestoringBackupId(null);
    }
  };

  const startPresentation = (deckId, slideIdx = 0) => {
    setActiveDeckId(deckId);
    setCurrentSlideIndex(slideIdx);
    setView('present');
  };

  const openEditor = (deckId) => {
    if (!checkCanEdit()) return;
    setActiveDeckId(deckId);
    setCurrentSlideIndex(0);
    setView('editor');
  };

  const updateActiveDeck = (updater) => {
    if (!checkCanEdit()) return;
    setPresentations((prev) =>
      prev.map((deck) => (deck.id === activeDeck.id ? updater(deck) : deck))
    );
  };

  const updateActiveSlide = (newSlideData) => {
    updateActiveDeck((deck) => {
      const updatedSlides = [...deck.slides];
      updatedSlides[currentSlideIndex] = {
        ...updatedSlides[currentSlideIndex],
        ...newSlideData,
      };
      return { ...deck, updatedAt: new Date().toISOString().slice(0, 10), slides: updatedSlides };
    });
  };

  const changeSlideType = (newType) => {
    const merged = mergeSlideTypeChange(activeSlide, newType, activeDeck?.kahootUrl);
    updateActiveSlide(merged);
  };

  const addSlideWithTemplate = (templateType) => {
    if (!checkCanEdit()) return;
    const newSlide = getSlideTemplateDefaults(templateType, 'slide-' + Date.now());
    updateActiveDeck((deck) => {
      const nextSlides = [...deck.slides];
      nextSlides.splice(currentSlideIndex + 1, 0, newSlide);
      return { ...deck, slides: nextSlides };
    });
    setCurrentSlideIndex((prev) => prev + 1);
    showToast('Nový slajd byl přidán (nezapomeňte uložit do Firebase)');
  };

  const deleteCurrentSlide = () => {
    if (!checkCanEdit()) return;
    if (activeDeck.slides.length <= 1) {
      showToast('Prezentace musí obsahovat alespoň 1 slajd');
      return;
    }
    updateActiveDeck((deck) => ({
      ...deck,
      slides: deck.slides.filter((_, idx) => idx !== currentSlideIndex),
    }));
    setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
    showToast('Slajd byl odstraněn');
  };

  const moveSlide = (direction) => {
    if (!checkCanEdit()) return;
    const targetIdx = currentSlideIndex + direction;
    if (targetIdx < 0 || targetIdx >= activeDeck.slides.length) return;
    updateActiveDeck((deck) => {
      const nextSlides = [...deck.slides];
      const [moved] = nextSlides.splice(currentSlideIndex, 1);
      nextSlides.splice(targetIdx, 0, moved);
      return { ...deck, slides: nextSlides };
    });
    setCurrentSlideIndex(targetIdx);
  };

  const createNewPresentation = () => {
    if (!checkCanEdit()) return;
    const newDeck = createBlankDeck();
    setPresentations((prev) => [newDeck, ...prev]);
    setActiveDeckId(newDeck.id);
    setCurrentSlideIndex(0);
    setView('editor');
    showToast('Vytvořena nová prezentace');
  };

  const duplicatePresentation = (deck) => {
    if (!checkCanEdit()) return;
    const copy = {
      ...JSON.parse(JSON.stringify(deck)),
      id: 'deck-' + Date.now(),
      title: `${deck.title} (Kopie)`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setPresentations((prev) => [copy, ...prev]);
    showToast('Prezentace byla zduplikována');
  };

  const deletePresentation = (deckId) => {
    if (!checkCanEdit()) return;
    if (presentations.length <= 1) {
      showToast('Nelze smazat poslední prezentaci');
      return;
    }
    const remaining = presentations.filter((p) => p.id !== deckId);
    setPresentations(remaining);
    if (activeDeckId === deckId && remaining[0]) {
      setActiveDeckId(remaining[0].id);
      setCurrentSlideIndex(0);
    }
    showToast('Prezentace byla smazána');
  };

  const handleImportAiDeck = (newDeck) => {
    if (!checkCanEdit()) return false;
    setPresentations((prev) => [newDeck, ...prev]);
    setActiveDeckId(newDeck.id);
    setCurrentSlideIndex(0);
    setView('editor');
    showToast('Nová prezentace byla vygenerována a otevřena v editoru!');
    return true;
  };

  const handleImageUpload = (e) => {
    if (!checkCanEdit()) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      updateActiveSlide({ imageUrl: event.target.result });
      showToast('Obrázek byl vložen do slajdu');
    };
    reader.readAsDataURL(file);
  };

  const exportAllData = () => {
    const dataStr = JSON.stringify({ presentations, resources, bonusData }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ict-portal-zaloha-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Kompletní záloha byla stažena do souboru .json');
  };

  const handleExportPdf = (deck) => {
    if (!deck) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPrintDeck(deck);
  };

  const handleExportPptx = async (deck) => {
    if (!deck || exportingPptxId) return;
    setExportingPptxId(deck.id);
    try {
      await exportDeckToPptx(deck);
      showToast('Prezentace byla vyexportována do PowerPointu (.pptx)');
    } catch (err) {
      console.error('Chyba při generování PPTX:', err);
      showToast('Nepodařilo se vygenerovat PPTX: ' + (err.message || err));
    } finally {
      setExportingPptxId(null);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">
        <div className="text-sm text-slate-400 animate-pulse">Ověřuji přihlášení...</div>
      </div>
    );
  }

  if (cloudStatus.configured && !isTeacher) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onEmailLogin={async (email, password) => {
            await fb.loginWithEmail(email, password);
            setShowLoginModal(false);
            showToast('Přihlášení učitele proběhlo úspěšně!');
          }}
          onGoogleLogin={async () => {
            await fb.loginWithGoogle();
            setShowLoginModal(false);
            showToast('Přihlášení přes Google účet proběhlo úspěšně!');
          }}
        />

        <div className="max-w-md w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff]">
            <Lock size={28} />
          </div>
          <h1 className="text-2xl font-bold mb-2">Učitelský portál ICT</h1>
          <p className="text-sm text-slate-400 mb-6">
            Správa prezentací, bonusových bodů a obsahu je dostupná pouze po přihlášení učitele.
          </p>

          <button
            onClick={() => setShowLoginModal(true)}
            className="w-full py-3 px-4 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-bold transition mb-6"
          >
            Přihlásit se jako učitel
          </button>

          <div className="border-t border-slate-800 pt-5">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-3">
              Veřejné sekce pro studenty
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <a
                href="./prezentovat.html"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
              >
                Prezentace
              </a>
              <a
                href="./ukol.html"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
              >
                Úkoly
              </a>
              <a
                href="./vanoce.html"
                className="px-3 py-1.5 rounded-lg bg-emerald-900/50 border border-emerald-500/30 hover:bg-emerald-800/60 text-emerald-200 transition"
              >
                🎄 Vánoční soutěž
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoadingCloud) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-white flex flex-col items-center justify-center gap-4 p-6">
        <div className="w-14 h-14 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff] animate-pulse">
          <Cloud size={30} />
        </div>
        <div className="text-lg font-bold">Načítám data z Firebase databáze...</div>
        <div className="text-xs text-slate-400">Synchronizace prezentací a bonusových bodů</div>
      </div>
    );
  }

  if (view === 'present' && activeDeck) {
    return (
      <>
        <PrintSlidesLayer deck={printDeck} onDone={() => setPrintDeck(null)} />
        <PresentationPlayer
          deck={activeDeck}
          currentSlideIndex={currentSlideIndex}
          setCurrentSlideIndex={setCurrentSlideIndex}
          onExit={() => setView('dashboard')}
          exitLabel="Zpět na portál"
          onEditSlide={() => setView('editor')}
          onExportPdf={handleExportPdf}
          onExportPptx={handleExportPptx}
          isExportingPptx={exportingPptxId === activeDeck.id}
        />
      </>
    );
  }

  const totalPendingGrades = getTotalPendingGrades(bonusData);

  return (
    <>
      <PrintSlidesLayer deck={printDeck} onDone={() => setPrintDeck(null)} />

      <div className="print:hidden min-h-screen bg-[#0b1120] text-slate-100 flex flex-col font-sans">
        {notification && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#00d2ff] text-slate-950 font-bold px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5">
            <CircleCheck size={20} />
            <span>{notification}</span>
          </div>
        )}

        <UnsavedChangesBar
          unsavedChanges={unsavedChanges}
          onDiscard={handleDiscardChanges}
          onOpenConfirm={() => setShowSaveConfirmModal(true)}
        />

        <SaveConfirmModal
          isOpen={showSaveConfirmModal}
          unsavedChanges={unsavedChanges}
          saveNote={saveNote}
          setSaveNote={setSaveNote}
          isSaving={isSaving}
          onClose={() => setShowSaveConfirmModal(false)}
          onConfirm={handleConfirmSaveToFirebase}
        />

        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onEmailLogin={async (email, password) => {
            await fb.loginWithEmail(email, password);
            setShowLoginModal(false);
            showToast('Přihlášení učitele proběhlo úspěšně!');
          }}
          onGoogleLogin={async () => {
            await fb.loginWithGoogle();
            setShowLoginModal(false);
            showToast('Přihlášení přes Google účet proběhlo úspěšně!');
          }}
        />

        <IconPickerModal
          onSelect={iconPickerTarget}
          onClose={() => setIconPickerTarget(null)}
        />

        <Navbar
          view={view}
          setView={setView}
          cloudStatus={cloudStatus}
          totalPendingGrades={totalPendingGrades}
          isTeacher={isTeacher}
          currentUser={currentUser}
          onOpenLogin={() => setShowLoginModal(true)}
          onLogout={async () => {
            await fb.logout();
            showToast('Byl jste odhlášen.');
          }}
        />

        {view === 'dashboard' && (
          <Dashboard
            presentations={presentations}
            resources={resources}
            onCreatePresentation={createNewPresentation}
            onOpenAiGenerator={() => setView('ai-generator')}
            onStartPresentation={startPresentation}
            onOpenEditor={openEditor}
            onDuplicatePresentation={duplicatePresentation}
            onDeletePresentation={deletePresentation}
            onExportPdf={handleExportPdf}
            onExportPptx={handleExportPptx}
            exportingPptxId={exportingPptxId}
          />
        )}

        {view === 'editor' && (
          <SlideEditor
            presentations={presentations}
            activeDeck={activeDeck}
            currentSlideIndex={currentSlideIndex}
            setActiveDeckId={setActiveDeckId}
            setCurrentSlideIndex={setCurrentSlideIndex}
            onUpdateDeck={updateActiveDeck}
            onUpdateSlide={updateActiveSlide}
            onChangeSlideType={changeSlideType}
            onAddSlide={addSlideWithTemplate}
            onMoveSlide={moveSlide}
            onDeleteSlide={deleteCurrentSlide}
            onStartPresentation={startPresentation}
            onOpenIconPicker={(cb) => setIconPickerTarget(() => cb)}
            onImageUpload={handleImageUpload}
          />
        )}

        {view === 'bonus' && (
          <BonusTracker
            bonusData={bonusData}
            setBonusData={setBonusData}
            showToast={showToast}
            isTeacher={isTeacher}
          />
        )}

        {view === 'ai-generator' && (
          <AiGenerator onImportDeck={handleImportAiDeck} showToast={showToast} />
        )}

        {view === 'history' && (
          <HistoryBackups
            cloudStatus={cloudStatus}
            projectId={fb.getProjectId()}
            isSaving={isSaving}
            backupsList={backupsList}
            isLoadingBackups={isLoadingBackups}
            restoringBackupId={restoringBackupId}
            onSeedDatabase={handleSeedDatabase}
            onExportAllData={exportAllData}
            onRefreshBackups={fetchBackupsList}
            onRestoreBackup={handleRestoreBackup}
          />
        )}
      </div>
    </>
  );
}

