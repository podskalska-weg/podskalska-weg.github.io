// ============================================================================
// KONFIGURACE FIREBASE PROJEKTU (Podskalska-ICT)
// ============================================================================
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBWW3aTHRvQyolkZvDSNuI2CJ23NH_k8Ls',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'podskalska-ict.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'podskalska-ict',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'podskalska-ict.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '877965643224',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:877965643224:web:48eed99635bb3ae4b636ad',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-Z8988ZB2NE',
};

// Při lokálním vývoji (npm run dev) lze obejít přihlašování.
// Při produkčním buildu (GitHub Pages) je import.meta.env.DEV vždy false -> vyžaduje přihlášení učitele.
export const DEV_BYPASS_AUTH =
  import.meta.env.DEV && import.meta.env.VITE_DEV_BYPASS_AUTH !== 'false';

// Volitelně omezte oprávnění učitele na konkrétní e-mail (např. 'ucitel@skola.cz')
export const TEACHER_EMAIL = import.meta.env.VITE_TEACHER_EMAIL || 'erik.weglarz2@gmail.com';

let app = null;
let db = null;
let auth = null;
let initError = null;

export const isFirebaseConfigured = Boolean(
  FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('DOPLNTE_')
);

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    db = getFirestore(app);
    auth = getAuth(app);
  } catch (err) {
    console.error('Chyba inicializace Firebase:', err);
    initError = err.message || 'Chyba při připojování k Firebase.';
  }
}

export { app, db, auth, initError };
