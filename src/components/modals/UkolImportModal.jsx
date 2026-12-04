import React, { useState, useEffect, useRef } from 'react';
import { slugify } from '../../utils/ukolMarkdown';

export function UkolImportModal({ isOpen, initialUkol, onClose, onApply, onDownload }) {
  const [idVal, setIdVal] = useState('');
  const [nazev, setNazev] = useState('');
  const [zadani, setZadani] = useState('');
  const [tahak, setTahak] = useState('');
  const nazevInputRef = useRef(null);

  useEffect(() => {
    if (isOpen && initialUkol) {
      setIdVal(initialUkol.id || '');
      setNazev(initialUkol.nazev || '');
      setZadani(initialUkol.zadani || '');
      setTahak(initialUkol.tahak || '');
    }
  }, [isOpen, initialUkol]);

  if (!isOpen) return null;

  const buildUkol = () => {
    const cleanNazev = nazev.trim() || 'Nový úkol';
    const cleanId = slugify(idVal.trim() || cleanNazev);
    return { id: cleanId, nazev: cleanNazev, zadani, tahak };
  };

  const handleClear = () => {
    setIdVal('');
    setNazev('');
    setZadani('');
    setTahak('');
    setTimeout(() => nazevInputRef.current?.focus(), 0);
  };

  return (
    <div className="modal-backdrop open no-print" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Nový úkol nebo zdrojový Markdown</h2>
        <div className="modal-hint">
          <strong>Formátování:</strong>{' '}
          <code>## Sekce</code> &nbsp;|&nbsp;
          <code>### Krok</code> &nbsp;|&nbsp;
          <code>[ ] Checkbox</code> &nbsp;|&nbsp;
          <code>- Odrážka</code> &nbsp;|&nbsp;
          <code>1. Číslo</code> &nbsp;|&nbsp;
          <code>&gt; Box</code> &nbsp;|&nbsp;
          <code>&gt;! Pozor</code> &nbsp;|&nbsp;
          <code>**tučně**</code> &nbsp;|&nbsp;
          <code>`příkaz`</code>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="fId">ID souboru (bez diakritiky)</label>
            <input
              id="fId"
              value={idVal}
              onChange={(e) => setIdVal(e.target.value)}
              placeholder="03-nazev-ukolu"
            />
          </div>
          <div className="form-field">
            <label htmlFor="fNazev">Název úkolu</label>
            <input
              id="fNazev"
              ref={nazevInputRef}
              value={nazev}
              onChange={(e) => setNazev(e.target.value)}
              placeholder="Název nového úkolu"
            />
          </div>
        </div>

        <div className="textareas-grid">
          <div className="form-field">
            <label htmlFor="fZadani">1. Zadání a požadavky</label>
            <textarea
              id="fZadani"
              value={zadani}
              onChange={(e) => setZadani(e.target.value)}
              placeholder="Sem vlož text zadání..."
            />
          </div>
          <div className="form-field">
            <label htmlFor="fTahak">2. Tahák a podrobnější návod</label>
            <textarea
              id="fTahak"
              value={tahak}
              onChange={(e) => setTahak(e.target.value)}
              placeholder="Sem vlož tahák a postup..."
            />
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn" type="button" onClick={onClose}>
            Zavřít
          </button>
          <button className="btn" type="button" onClick={handleClear}>
            Vyčistit (nový)
          </button>
          <button className="btn" type="button" onClick={() => onApply(buildUkol())}>
            Zobrazit v dokumentu
          </button>
          <button className="btn btn-primary" type="button" onClick={() => onDownload(buildUkol())}>
            Stáhnout .js soubor
          </button>
        </div>
      </div>
    </div>
  );
}
