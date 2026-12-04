// ============================================================================
// FIREBASE SLUŽBA: CLOUD FIRESTORE, PŘIHLÁŠENÍ UČITELE A HISTORIE ZÁLOH
// ============================================================================
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  collection,
  addDoc,
  writeBatch,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import {
  db,
  auth,
  initError,
  isFirebaseConfigured,
  FIREBASE_CONFIG,
  DEV_BYPASS_AUTH,
  TEACHER_EMAIL,
} from '../config/firebase';
import {
  INITIAL_PRESENTATIONS,
  INITIAL_RESOURCES,
  INITIAL_BONUS_DATA,
} from '../data';

export function isConfigured() {
  return isFirebaseConfigured;
}

export function isInitialized() {
  return Boolean(db && auth);
}

export function getInitError() {
  return initError;
}

export function getProjectId() {
  return FIREBASE_CONFIG.projectId || '';
}

export function isTeacherUser(user) {
  if (DEV_BYPASS_AUTH) return true;
  if (!user) return false;
  const allowedEmail = TEACHER_EMAIL.trim().toLowerCase();
  if (!allowedEmail) return true;
  return (user.email || '').trim().toLowerCase() === allowedEmail;
}

export function onAuthChanged(callback) {
  if (DEV_BYPASS_AUTH) {
    callback({ email: 'ucitel@lokalni-test.cz' }, true);
    if (!auth) return () => {};
  }
  if (!auth) {
    callback(null, false);
    return () => {};
  }
  return onAuthStateChanged(auth, (user) => {
    if (DEV_BYPASS_AUTH && !user) {
      callback({ email: 'ucitel@lokalni-test.cz' }, true);
      return;
    }
    callback(user, isTeacherUser(user));
  });
}

export async function loginWithEmail(email, password) {
  if (!auth) throw new Error('Firebase není nakonfigurován.');
  const cred = await signInWithEmailAndPassword(auth, email, password);
  if (!isTeacherUser(cred.user)) {
    await signOut(auth);
    throw new Error('Tento účet nemá oprávnění učitele.');
  }
  return cred.user;
}

export async function loginWithGoogle() {
  if (!auth) throw new Error('Firebase není nakonfigurován.');
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  if (!isTeacherUser(cred.user)) {
    await signOut(auth);
    throw new Error('Tento Google účet nemá oprávnění učitele.');
  }
  return cred.user;
}

export async function logout() {
  if (auth) {
    await signOut(auth);
  }
}

// Načtení aktuálního stavu z Cloud Firestore
export async function loadPortalData() {
  const defaults = {
    presentations: INITIAL_PRESENTATIONS,
    resources: INITIAL_RESOURCES,
    bonusData: INITIAL_BONUS_DATA,
  };

  if (!db) {
    return { ...defaults, fromCloud: false, needsInit: false };
  }

  const [presSnap, resSnap, bonusSnap] = await Promise.all([
    getDoc(doc(db, 'portal_state', 'presentations')),
    getDoc(doc(db, 'portal_state', 'resources')),
    getDoc(doc(db, 'portal_state', 'bonus')),
  ]);

  const hasAnyDoc = presSnap.exists() || resSnap.exists() || bonusSnap.exists();

  return {
    presentations:
      presSnap.exists() && Array.isArray(presSnap.data().items)
        ? presSnap.data().items
        : defaults.presentations,
    resources:
      resSnap.exists() && Array.isArray(resSnap.data().items)
        ? resSnap.data().items
        : defaults.resources,
    bonusData:
      bonusSnap.exists() && bonusSnap.data().data
        ? bonusSnap.data().data
        : defaults.bonusData,
    fromCloud: true,
    needsInit: !hasAnyDoc,
    lastUpdated: bonusSnap.exists()
      ? bonusSnap.data().updatedAt
      : presSnap.exists()
      ? presSnap.data().updatedAt
      : null,
  };
}

// Načtení pouze prezentací (pro čistý režim prezentovat.html – funguje i když je bonus zabezpečený jen pro učitele)
export async function loadPresentationsOnly() {
  if (!db) return INITIAL_PRESENTATIONS;
  const presSnap = await getDoc(doc(db, 'portal_state', 'presentations'));
  if (presSnap.exists() && Array.isArray(presSnap.data().items) && presSnap.data().items.length > 0) {
    return presSnap.data().items;
  }
  return INITIAL_PRESENTATIONS;
}

// Uložení nového stavu + automatické vytvoření zálohy předchozího stavu
export async function savePortalDataWithBackup({
  prevState,
  nextState,
  changesList,
  customNote,
  userEmail,
}) {
  if (!db) {
    throw new Error('Firebase není připojen.');
  }

  const nowIso = new Date().toISOString();
  const summaryText =
    customNote && customNote.trim()
      ? customNote.trim()
      : changesList.length > 0
      ? changesList.slice(0, 3).join('; ')
      : 'Aktualizace dat';

  // 1. Záloha PŘEDCHOZÍHO stavu v kolekci portal_backups
  await addDoc(collection(db, 'portal_backups'), {
    createdAt: serverTimestamp(),
    createdAtIso: nowIso,
    createdBy: userEmail || 'učitel',
    summary: summaryText,
    changes: changesList,
    presentations: prevState.presentations,
    resources: prevState.resources,
    bonusData: prevState.bonusData,
  });

  // 2. Atomický zápis nového stavu do portal_state
  const batch = writeBatch(db);
  batch.set(doc(db, 'portal_state', 'presentations'), {
    items: nextState.presentations,
    updatedAt: nowIso,
    updatedBy: userEmail || 'učitel',
  });
  batch.set(doc(db, 'portal_state', 'resources'), {
    items: nextState.resources,
    updatedAt: nowIso,
    updatedBy: userEmail || 'učitel',
  });
  batch.set(doc(db, 'portal_state', 'bonus'), {
    data: nextState.bonusData,
    updatedAt: nowIso,
    updatedBy: userEmail || 'učitel',
  });

  await batch.commit();

  // 3. Úklid starých záloh (držíme posledních 25 verzí)
  try {
    const oldSnaps = await getDocs(
      query(collection(db, 'portal_backups'), orderBy('createdAtIso', 'desc'))
    );
    if (oldSnaps.docs.length > 25) {
      const delBatch = writeBatch(db);
      oldSnaps.docs.slice(25).forEach((d) => delBatch.delete(d.ref));
      await delBatch.commit();
    }
  } catch (cleanupErr) {
    console.warn('Úklid starších záloh přeskočen:', cleanupErr);
  }

  return nowIso;
}

// Načtení seznamu záloh z historie
export async function loadBackups() {
  if (!db) return [];
  const snap = await getDocs(
    query(collection(db, 'portal_backups'), orderBy('createdAtIso', 'desc'), limit(25))
  );
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

// Obnovení konkrétní zálohy (nejprve zazálohuje současný stav)
export async function restoreBackup(backupItem, currentState, userEmail) {
  if (!db) throw new Error('Firebase není připojen.');
  const nextState = {
    presentations: backupItem.presentations || currentState.presentations,
    resources: backupItem.resources || currentState.resources,
    bonusData: backupItem.bonusData || currentState.bonusData,
  };
  const dateLabel = backupItem.createdAtIso
    ? new Date(backupItem.createdAtIso).toLocaleString('cs-CZ')
    : 'vybrané verze';

  return savePortalDataWithBackup({
    prevState: currentState,
    nextState,
    changesList: [`Obnovení ze zálohy (${dateLabel})`],
    customNote: `Obnovena záloha z ${dateLabel}`,
    userEmail,
  });
}

// Výpočet přehledného seznamu změn mezi uloženým stavem a rozpracovanými změnami
export function computeChangesSummary(saved, draft) {
  if (!saved || !draft) return [];
  const changes = [];

  const oldClasses = saved.bonusData?.classes || [];
  const newClasses = draft.bonusData?.classes || [];

  newClasses.forEach((nCls) => {
    const oCls = oldClasses.find((c) => c.id === nCls.id);
    if (!oCls) {
      changes.push(`Nová třída "${nCls.name}" (${nCls.students?.length || 0} žáků)`);
      return;
    }

    (nCls.topics || []).forEach((nt) => {
      if (!(oCls.topics || []).some((ot) => ot.id === nt.id)) {
        changes.push(`${nCls.name}: Přidán sloupec "${nt.name}"`);
      }
    });
    (oCls.topics || []).forEach((ot) => {
      if (!(nCls.topics || []).some((nt) => nt.id === ot.id)) {
        changes.push(`${nCls.name}: Odebrán sloupec "${ot.name}"`);
      }
    });

    (nCls.students || []).forEach((nst) => {
      const ost = (oCls.students || []).find((s) => s.id === nst.id);
      if (!ost) {
        changes.push(`${nCls.name}: Přidán žák ${nst.name}`);
        return;
      }
      (nCls.topics || []).forEach((topic) => {
        const oldVal = Number(ost.points?.[topic.id] || 0);
        const newVal = Number(nst.points?.[topic.id] || 0);
        if (oldVal !== newVal) {
          const diffStr = newVal > oldVal ? `+1 bod (${topic.name})` : `-1 bod (${topic.name})`;
          changes.push(`${nCls.name}: ${nst.name} → ${diffStr}`);
        }
      });
      const oldGrades = Number(ost.givenGrades || 0);
      const newGrades = Number(nst.givenGrades || 0);
      if (oldGrades !== newGrades) {
        if (newGrades > oldGrades) {
          changes.push(`${nCls.name}: ${nst.name} → zapsána známka 1 (celkem ${newGrades}×)`);
        } else {
          changes.push(`${nCls.name}: ${nst.name} → zrušena známka 1 (celkem ${newGrades}×)`);
        }
      }
    });

    (oCls.students || []).forEach((ost) => {
      if (!(nCls.students || []).some((nst) => nst.id === ost.id)) {
        changes.push(`${nCls.name}: Odebrán žák ${ost.name}`);
      }
    });
  });

  oldClasses.forEach((oCls) => {
    if (!newClasses.some((nCls) => nCls.id === oCls.id)) {
      changes.push(`Smazána třída "${oCls.name}"`);
    }
  });

  const oldPres = saved.presentations || [];
  const newPres = draft.presentations || [];

  newPres.forEach((np) => {
    const op = oldPres.find((p) => p.id === np.id);
    if (!op) {
      changes.push(`Nová prezentace "${np.title}" (${np.slides?.length || 0} slajdů)`);
    } else if (JSON.stringify(op) !== JSON.stringify(np)) {
      changes.push(`Upravena prezentace "${np.title}" (${np.slides?.length || 0} slajdů)`);
    }
  });

  oldPres.forEach((op) => {
    if (!newPres.some((np) => np.id === op.id)) {
      changes.push(`Smazána prezentace "${op.title}"`);
    }
  });

  if (JSON.stringify(saved.resources || []) !== JSON.stringify(draft.resources || [])) {
    changes.push('Upraveny doplňkové výukové materiály');
  }

  return changes;
}
