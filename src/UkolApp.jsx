import React, { useState, useEffect, useRef, useCallback } from 'react';
import { INITIAL_UKOLY, DEMO_UKOL } from './data/ukoly';
import { parseMarkdown, htmlToMarkdown, downloadUkolJs } from './utils/ukolMarkdown';
import { UkolImportModal } from './components/modals/UkolImportModal';

function getInitialUkolyMap() {
  if (Object.keys(INITIAL_UKOLY).length > 0) {
    return JSON.parse(JSON.stringify(INITIAL_UKOLY));
  }
  return { [DEMO_UKOL.id]: { ...DEMO_UKOL } };
}

export function UkolApp() {
  const [ukoly, setUkoly] = useState(getInitialUkolyMap);
  const [currentId, setCurrentId] = useState(() => {
    const map = getInitialUkolyMap();
    const urlId = new URLSearchParams(window.location.search).get('id');
    return urlId && map[urlId] ? urlId : Object.keys(map)[0];
  });
  const [currentMode, setCurrentMode] = useState(() => {
    const urlMode = new URLSearchParams(window.location.search).get('mode');
    return urlMode === 'tahak' ? 'tahak' : 'zadani';
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalInitialUkol, setModalInitialUkol] = useState(null);
  const [renderKey, setRenderKey] = useState(0);

  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const ukolyRef = useRef(ukoly);
  ukolyRef.current = ukoly;

  const activeUkol = ukoly[currentId] || DEMO_UKOL;
  const isZadani = currentMode === 'zadani';

  // Přepínání světlého / tmavého tématu na body
  useEffect(() => {
    document.body.classList.toggle('theme-light', isLightTheme);
    return () => document.body.classList.remove('theme-light');
  }, [isLightTheme]);

  // Aktualizace titulku záložky (použije se jako výchozí název PDF)
  useEffect(() => {
    const suffix = currentMode === 'zadani' ? 'zadani' : 'tahak';
    document.title = `${activeUkol.id || 'ukol'}-${suffix}`;
  }, [activeUkol.id, currentMode]);

  const clearEditControls = useCallback(() => {
    if (!contentRef.current) return;
    contentRef.current.querySelectorAll('.block-del-btn').forEach((btn) => btn.remove());
  }, []);

  const attachEditControls = useCallback(() => {
    clearEditControls();
    if (!contentRef.current) return;
    const targets = contentRef.current.querySelectorAll(
      '.doc-section, .step-card, .doc-lead, .callout'
    );
    targets.forEach((el) => {
      if (el.classList.contains('has-steps')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'block-del-btn no-export no-print';
      btn.contentEditable = 'false';
      btn.title = 'Smazat tento blok';
      btn.textContent = '×';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.remove();
        setHasChanges(true);
      });
      el.appendChild(btn);
    });
  }, [clearEditControls]);

  // Vykreslení DOMu jen při změně úkolu, režimu nebo vynuceném překreslení (ne při psaní -> kurzor neskáče!)
  useEffect(() => {
    const ukol = ukolyRef.current[currentId] || DEMO_UKOL;
    if (titleRef.current) {
      titleRef.current.textContent = ukol.nazev || 'Bez názvu';
    }
    if (contentRef.current) {
      contentRef.current.innerHTML = parseMarkdown(
        currentMode === 'zadani' ? ukol.zadani : ukol.tahak
      );
      if (isEditing) {
        attachEditControls();
      }
    }
  }, [currentId, currentMode, renderKey]);

  // Připojení/odebrání křížků při zapnutí/vypnutí režimu editace
  useEffect(() => {
    if (isEditing) {
      attachEditControls();
    } else {
      clearEditControls();
    }
  }, [isEditing, attachEditControls, clearEditControls]);

  // Synchronizace ručních úprav z contentEditable DOMu zpět do stavu
  const syncFromDom = useCallback(() => {
    if (!isEditing || !currentId || !ukolyRef.current[currentId]) {
      return ukolyRef.current[currentId] || DEMO_UKOL;
    }
    clearEditControls();
    const cur = ukolyRef.current[currentId];
    const newTitle = titleRef.current?.textContent.trim();
    const newMd = contentRef.current ? htmlToMarkdown(contentRef.current) : cur[currentMode];
    const updated = {
      ...cur,
      nazev: newTitle || cur.nazev,
      [currentMode]: newMd,
    };
    const nextMap = { ...ukolyRef.current, [currentId]: updated };
    ukolyRef.current = nextMap;
    setUkoly(nextMap);
    attachEditControls();
    return updated;
  }, [isEditing, currentId, currentMode, clearEditControls, attachEditControls]);

  const handleToggleEdit = () => {
    if (isEditing) {
      syncFromDom();
      setIsEditing(false);
      setRenderKey((k) => k + 1);
    } else {
      setIsEditing(true);
    }
  };

  const handleSelectChange = (nextId) => {
    syncFromDom();
    setCurrentId(nextId);
  };

  const handleSwitchMode = (nextMode) => {
    if (nextMode === currentMode) return;
    syncFromDom();
    setCurrentMode(nextMode);
  };

  const handleQuickDownload = () => {
    const synced = syncFromDom();
    downloadUkolJs(synced);
    setHasChanges(false);
  };

  const handlePrint = () => {
    if (isEditing) {
      syncFromDom();
      setIsEditing(false);
      setRenderKey((k) => k + 1);
      setTimeout(() => window.print(), 80);
    } else {
      window.print();
    }
  };

  const handleOpenModal = () => {
    const synced = syncFromDom();
    setModalInitialUkol(synced);
    setShowModal(true);
  };

  const handleApplyModal = (u) => {
    const nextMap = { ...ukolyRef.current, [u.id]: u };
    ukolyRef.current = nextMap;
    setUkoly(nextMap);
    setCurrentId(u.id);
    setHasChanges(true);
    setShowModal(false);
    setRenderKey((k) => k + 1);
  };

  const handleDownloadModal = (u) => {
    const nextMap = { ...ukolyRef.current, [u.id]: u };
    ukolyRef.current = nextMap;
    setUkoly(nextMap);
    setCurrentId(u.id);
    downloadUkolJs(u);
    setHasChanges(false);
    setShowModal(false);
    setRenderKey((k) => k + 1);
  };

  // Akce formátovací lišty
  const getClosestInContent = (selector) => {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !contentRef.current) return null;
    let node = sel.anchorNode;
    if (node && node.nodeType === Node.TEXT_NODE) node = node.parentElement;
    return node && contentRef.current.contains(node) ? node.closest(selector) : null;
  };

  const handleRibbonAction = (cmd, action) => {
    if (!isEditing || !contentRef.current) return;

    if (cmd) {
      document.execCommand(cmd, false, null);
      setHasChanges(true);
      return;
    }

    if (action === 'code') {
      const sel = window.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const existingCode = getClosestInContent('code');
      if (existingCode && !existingCode.closest('pre')) {
        existingCode.replaceWith(document.createTextNode(existingCode.textContent));
      } else {
        const codeEl = document.createElement('code');
        codeEl.textContent = range.toString() || 'příkaz';
        range.deleteContents();
        range.insertNode(codeEl);
      }
      setHasChanges(true);
      return;
    }

    if (action === 'section') {
      const sec = document.createElement('section');
      sec.className = 'doc-section';
      sec.innerHTML = '<h2>Nová sekce</h2><p>Text sekce...</p>';
      const curSec = getClosestInContent('.doc-section');
      if (curSec) curSec.after(sec);
      else contentRef.current.appendChild(sec);
      attachEditControls();
      setHasChanges(true);
      return;
    }

    if (action === 'step') {
      const step = document.createElement('div');
      step.className = 'step-card';
      step.innerHTML = '<h3>Nový krok</h3><ul><li>Popis postupu...</li></ul>';
      const curStep = getClosestInContent('.step-card');
      const curSec = getClosestInContent('.doc-section');
      if (curStep) curStep.after(step);
      else if (curSec) {
        curSec.classList.add('has-steps');
        curSec.appendChild(step);
      } else {
        contentRef.current.appendChild(step);
      }
      attachEditControls();
      setHasChanges(true);
      return;
    }

    if (action === 'checkbox') {
      const curList = getClosestInContent('ul.checklist');
      const li = document.createElement('li');
      li.innerHTML =
        '<span class="cb" contenteditable="false"></span><span class="cb-text">Nový požadavek</span>';
      if (curList) curList.appendChild(li);
      else {
        const ul = document.createElement('ul');
        ul.className = 'checklist';
        ul.appendChild(li);
        (getClosestInContent('.step-card, .doc-section') || contentRef.current).appendChild(ul);
      }
      setHasChanges(true);
      return;
    }

    if (action === 'callout' || action === 'warn') {
      const box = document.createElement('div');
      box.className = action === 'warn' ? 'callout warn' : 'callout';
      box.innerHTML =
        action === 'warn'
          ? '<strong>Pozor:</strong> Doplň upozornění...'
          : '<strong>Poznámka:</strong> Doplň text...';
      (getClosestInContent('.step-card, .doc-section') || contentRef.current).appendChild(box);
      attachEditControls();
      setHasChanges(true);
      return;
    }

    if (action === 'tableRow') {
      const curRow = getClosestInContent('tr');
      const curTable = getClosestInContent('table');
      if (curTable) {
        const cols = curTable.querySelector('tr')?.children.length || 3;
        const tr = document.createElement('tr');
        for (let c = 0; c < cols; c++) {
          const td = document.createElement('td');
          td.textContent = '—';
          tr.appendChild(td);
        }
        if (curRow && curRow.parentElement.tagName === 'TBODY') curRow.after(tr);
        else (curTable.querySelector('tbody') || curTable).appendChild(tr);
      } else {
        const table = document.createElement('table');
        table.innerHTML = `
          <thead><tr><th>Sloupec 1</th><th>Sloupec 2</th><th>Sloupec 3</th></tr></thead>
          <tbody><tr><td>Hodnota</td><td>Hodnota</td><td>Hodnota</td></tr></tbody>
        `;
        (getClosestInContent('.step-card, .doc-section') || contentRef.current).appendChild(table);
      }
      setHasChanges(true);
    }
  };

  const ukolKeys = Object.keys(ukoly);

  return (
    <>
      <div className="print-bg" aria-hidden="true" />

      {/* HORNÍ LIŠTA + PŘÍMÁ EDITACE */}
      <div className="topbar-wrap no-print">
        <div className="toolbar">
          <div className="toolbar-group">
            <select
              aria-label="Vybrat úkol"
              value={currentId}
              onChange={(e) => handleSelectChange(e.target.value)}
            >
              {ukolKeys.map((k) => (
                <option key={k} value={k}>
                  {ukoly[k].nazev || k}
                </option>
              ))}
            </select>
            <button
              className={`btn btn-mode ${isZadani ? 'active-zadani' : ''}`}
              type="button"
              onClick={() => handleSwitchMode('zadani')}
            >
              1. Zadání a požadavky
            </button>
            <button
              className={`btn btn-mode ${!isZadani ? 'active-tahak' : ''}`}
              type="button"
              onClick={() => handleSwitchMode('tahak')}
            >
              2. Tahák a návod
            </button>
          </div>

          <div className="toolbar-group">
            <button
              className="btn"
              type="button"
              title="Přepnout tmavý styl portálu / světlý tisk"
              onClick={() => setIsLightTheme((prev) => !prev)}
            >
              {isLightTheme ? '🌙 Tmavý styl' : '☀️ Světlý tisk'}
            </button>
            <button
              className={`btn btn-edit ${isEditing ? 'is-active' : ''}`}
              type="button"
              onClick={handleToggleEdit}
            >
              {isEditing ? '✓ Hotovo (ukončit úpravy)' : '✏️ Upravit v dokumentu'}
            </button>
            <button className="btn" type="button" onClick={handleOpenModal}>
              + Nový / Markdown
            </button>
            <button
              className={`btn btn-save ${hasChanges ? 'has-changes' : ''}`}
              type="button"
              onClick={handleQuickDownload}
            >
              {hasChanges ? 'Stáhnout .js ●' : 'Stáhnout .js'}
            </button>
            <button className="btn btn-primary" type="button" onClick={handlePrint}>
              Uložit jako PDF
            </button>
          </div>
        </div>

        <div
          className={`edit-ribbon ${isEditing ? 'open' : ''}`}
          onMouseDown={(e) => {
            if (e.target.closest('button')) e.preventDefault();
          }}
        >
          <span className="ribbon-label">Úprava v dokumentu:</span>
          <button
            className="ribbon-btn"
            type="button"
            title="Tučně"
            onClick={() => handleRibbonAction('bold')}
          >
            <strong>B</strong>
          </button>
          <button
            className="ribbon-btn"
            type="button"
            title="Kurzíva"
            onClick={() => handleRibbonAction('italic')}
          >
            <em>I</em>
          </button>
          <button
            className="ribbon-btn"
            type="button"
            title="Příkaz / kód"
            onClick={() => handleRibbonAction(null, 'code')}
          >
            <code>&lt;/&gt;</code>
          </button>
          <span className="ribbon-sep" />
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'section')}
          >
            + Sekce
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'step')}
          >
            + Krok
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction('insertUnorderedList')}
          >
            • Odrážky
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction('insertOrderedList')}
          >
            1. Číslování
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'checkbox')}
          >
            ☐ Checkbox
          </button>
          <span className="ribbon-sep" />
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'callout')}
          >
            + Box
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'warn')}
          >
            + Pozor
          </button>
          <button
            className="ribbon-btn"
            type="button"
            onClick={() => handleRibbonAction(null, 'tableRow')}
          >
            + Tabulka / řádek
          </button>
        </div>
      </div>

      {/* DOKUMENT A4 */}
      <main
        className={`sheet ${isZadani ? 'mode-zadani' : 'mode-tahak'}${
          isEditing ? ' is-editing' : ''
        }`}
      >
        <table className="print-frame">
          <thead>
            <tr>
              <td>
                <div className="print-spacer" />
              </td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <header className="doc-header">
                  <h1
                    ref={titleRef}
                    className="doc-title"
                    contentEditable={isEditing}
                    suppressContentEditableWarning
                    onInput={() => setHasChanges(true)}
                  />
                  <span className="badge">
                    {isZadani ? 'Zadání a požadavky' : 'Tahák a návod'}
                  </span>
                </header>
                <article
                  ref={contentRef}
                  className="doc-content"
                  contentEditable={isEditing}
                  suppressContentEditableWarning
                  onInput={() => setHasChanges(true)}
                />
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>
                <div className="print-spacer" />
              </td>
            </tr>
          </tfoot>
        </table>
      </main>

      <UkolImportModal
        isOpen={showModal}
        initialUkol={modalInitialUkol}
        onClose={() => setShowModal(false)}
        onApply={handleApplyModal}
        onDownload={handleDownloadModal}
      />
    </>
  );
}
