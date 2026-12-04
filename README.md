# ICT Výukový Portál (Vite + React)

Moderní, modulární verze výukového portálu pro prezentace ICT, pracovní listy (Úkoly), bonusové body (Kahoot! klasifikaci) a cloudové zálohy ve Firebase.

## Spuštění lokálně (macOS / VS Code)

1. Otevřete složku projektu ve VS Code.
2. V terminálu spusťte:
   ```bash
   npm install
   npm run dev
   ```
3. Web se otevře na třech adresách:
   - `http://localhost:5173/` – kompletní učitelský portál (prezentace, editor, bonusové body, AI generátor, historie záloh)
   - `http://localhost:5173/prezentovat.html` – čistý režim pro žáky / promítání (podporuje `?id=...` a export do PDF i PPTX)
   - `http://localhost:5173/ukol.html` – pracovní listy a taháky A4 (podporuje `?id=...&mode=tahak`, přímou editaci, tmavý/světlý tisk a export do PDF)

## Přidání nového úkolu (bez ruční úpravy seznam.js)

1. V `ukol.html` klikněte na **+ Nový / Markdown** (nebo upravte úkol přímo v dokumentu) a klikněte na **Stáhnout .js**.
2. Stažený `.js` soubor pouze zkopírujte do složky `src/data/ukoly/`.
3. Vite ho automaticky načte a seřadí podle názvu (`import.meta.glob`) — soubor `seznam.js` už není potřeba.

## Nasazení na GitHub Pages

1. Nahrajte obsah této složky do svého GitHub repozitáře (větev `main`).
2. Na GitHubu otevřete **Settings → Pages → Build and deployment → Source** a vyberte **GitHub Actions**.
3. Po každém `git push` se web automaticky sestaví a nasadí.

## Zabezpečení Firebase (doporučeno)

- V souboru `src/config/firebase.js` (nebo v `.env.local`) si vyplňte `TEACHER_EMAIL` na svůj učitelský e-mail.
- Na GitHub Pages se `DEV_BYPASS_AUTH` automaticky vypne (`import.meta.env.DEV` je `false`), takže studenti mají režim jen pro čtení a úpravy vyžadují přihlášení učitele.
- V administraci Firebase (**Firestore Database → Rules**) nastavte zápis pouze pro přihlášeného učitele:
  ```javascript
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /portal_state/presentations {
        allow read: if true;
        allow write: if request.auth != null && request.auth.token.email == "vas@email.cz";
      }
      match /portal_state/resources {
        allow read: if true;
        allow write: if request.auth != null && request.auth.token.email == "vas@email.cz";
      }
      match /portal_state/bonus {
        allow read, write: if request.auth != null && request.auth.token.email == "vas@email.cz";
      }
      match /portal_backups/{backupId} {
        allow read, write: if request.auth != null && request.auth.token.email == "vas@email.cz";
      }
    }
  }
  ```

## Struktura projektu

- `src/config/firebase.js` – připojení k Firebase projektu
- `src/services/firebaseService.js` – čtení/zápis do Firestore, autentizace, 25 verzí záloh, diff změn
- `src/data/` – výchozí prezentace, obrázky, materiály, třídy a složka `ukoly/`
- `src/utils/` – ikony (`lucide-react`), export PPTX, Markdown parser úkolů, šablony slajdů, výpočty bodů
- `src/styles/ukol.css` – oddělené A4 styly a tisková pravidla pro `ukol.html`
- `src/components/` – sdílený 16:9 přehrávač, vykreslování slajdů, miniatury, tisk do PDF, navigace a modální okna
- `src/pages/` – Dashboard, Vizuální editor, Bonusové body, AI generátor a Historie záloh
