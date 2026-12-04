import React, { useState } from 'react';
import { Copy, Sparkles } from 'lucide-react';

export function AiGenerator({ onImportDeck, showToast }) {
  const [aiTopic, setAiTopic] = useState('Počítačové sítě: IP adresa, Router, Switch a Wi-Fi');
  const [jsonInput, setJsonInput] = useState('');

  const handleCopyPrompt = () => {
    const today = new Date().toISOString().slice(0, 10);
    const promptText = `Jsi středoškolský učitel informatiky (ICT). Vytvoř kompletní výukovou prezentaci (10–12 slajdů) na téma "${aiTopic}" přesně v tomto JSON formátu. Používej chytlavá přirovnání z běžného života (ELI5 analogie), vyvracej marketingové mýty a vybírej ikony výhradně ze seznamu: Cpu, HardDrive, Monitor, Zap, Fan, Shield, Terminal, Layers, Box, Cloud, Wifi, Globe, Lock, Key, User, Users, Clock, Flame, Wrench, Sliders, Activity, Database, Disc, Compass, Sparkles, AlertTriangle, CheckCircle, Gamepad2, Smartphone, Server, Rocket, Car, Mouse, Keyboard, Code, Award, Eye, Info.

Povolené kategorie: "Hardware" | "Operační systémy" | "Sítě" | "Programování".
Na posledním slajdu typu "kahoot" NIKDY negeneruj kvízové otázky (question/options) — uveď POUZE title, subtitle a zástupný odkaz "kahootUrl": "https://create.kahoot.it/".

Vrať POUZE čistý JSON objekt v této struktuře:
{
  "id": "deck-${Date.now()}",
  "title": "${aiTopic}",
  "subtitle": "Stručný podnadpis hodiny",
  "category": "Sítě",
  "badge": "ICT",
  "icon": "Wifi",
  "updatedAt": "${today}",
  "kahootUrl": "https://create.kahoot.it/",
  "slides": [
    { "id": "s1", "type": "title", "badge": "ICT", "icon": "Wifi", "title": "${aiTopic}", "subtitle": "Úvodní popis tématu" },
    { "id": "s2", "type": "cards-3", "badge": "ZÁKLADNÍ PRINCIP", "title": "Hlavní myšlenka", "analogy": "Přirovnání: ...", "cards": [
      { "icon": "Globe", "highlight": "Pojem 1", "title": "Nadpis 1", "text": "Vysvětlení..." },
      { "icon": "Wifi", "highlight": "Pojem 2", "title": "Nadpis 2", "text": "Vysvětlení..." },
      { "icon": "Shield", "highlight": "Pojem 3", "title": "Nadpis 3", "text": "Vysvětlení..." }
    ]},
    { "id": "s3", "type": "comparison", "badge": "POROVNÁNÍ", "title": "Varianta A vs. Varianta B", "analogy": "Rozdíl v praxi...", "left": { "icon": "Box", "title": "Varianta A", "subtitle": "Popis", "points": ["Bod 1", "Bod 2"] }, "right": { "icon": "Zap", "title": "Varianta B", "subtitle": "Popis", "points": ["Bod 1", "Bod 2"] } },
    { "id": "s4", "type": "summary", "badge": "ZÁVĚREČNÉ SHRNUTÍ", "title": "Co si odnést z dnešní hodiny?", "boxes": [
      { "icon": "Globe", "title": "Oblast 1", "items": ["Poznatek 1", "Poznatek 2"] },
      { "icon": "Wifi", "title": "Oblast 2", "items": ["Poznatek 1", "Poznatek 2"] },
      { "icon": "Shield", "title": "Oblast 3", "items": ["Poznatek 1", "Poznatek 2"] }
    ]},
    { "id": "s5", "type": "kahoot", "title": "KAHOOT! Čas na ověření znalostí", "subtitle": "Připravte si telefony a prověřte si dnešní látku.", "kahootUrl": "https://create.kahoot.it/" }
  ]
}`;
    navigator.clipboard.writeText(promptText);
    showToast('Prompt byl zkopírován do schránky!');
  };

  const handleImport = () => {
    try {
      const cleaned = jsonInput.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      if (parsed.title && Array.isArray(parsed.slides)) {
        const newDeck = {
          category: 'Hardware',
          badge: 'ICT',
          icon: 'Sparkles',
          kahootUrl: 'https://create.kahoot.it/',
          ...parsed,
          id: 'deck-' + Date.now(),
          updatedAt: parsed.updatedAt || new Date().toISOString().slice(0, 10),
        };
        const imported = onImportDeck(newDeck);
        if (imported) {
          setJsonInput('');
        }
      } else {
        showToast('JSON neobsahuje pole "title" nebo "slides"');
      }
    } catch {
      showToast('Neplatný JSON formát – zkontrolujte zkopírovaný text');
    }
  };

  return (
    <main className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-8">
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 text-[#00d2ff] font-bold text-sm uppercase tracking-wider mb-2">
          <Sparkles size={18} />
          <span>Zjednodušení tvorby nových prezentací</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
          AI Generátor se 100% jednotným designem a ikonami
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Vygenerujte prezentaci ve vašem Custom Gemu (nebo zkopírujte prompt níže), vložte
          výsledný JSON sem a prezentace se okamžitě vytvoří ve vašem stylu!
        </p>

        <div className="mt-6 space-y-4">
          <label className="block text-sm font-bold text-white">
            1. Zadejte téma vaší příští hodiny (automaticky se vloží do promptu):
          </label>
          <input
            type="text"
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white font-semibold focus:outline-none focus:border-[#00d2ff]"
          />

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase text-[#00d2ff]">
                Připravený prompt pro AI (Gemini / ChatGPT / Claude):
              </span>
              <button
                onClick={handleCopyPrompt}
                className="px-3 py-1.5 rounded-lg bg-[#00d2ff] text-slate-950 font-bold text-xs flex items-center gap-1.5"
              >
                <Copy size={14} />
                <span>Zkopírovat prompt pro AI</span>
              </button>
            </div>
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              Jsi středoškolský učitel informatiky (ICT). Vytvoř kompletní výukovou prezentaci na
              téma &quot;{aiTopic}&quot; s ELI5 přirovnáními, sjednocenými ikonami a Kahoot odkazem
              v JSON formátu...
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <label className="block text-sm font-bold text-white">
            2. Vložte sem vygenerovaný JSON z AI a klikněte na Vytvořit prezentaci:
          </label>
          <textarea
            rows={7}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='Sem vložte JSON objekt začínající { "id": ..., "title": ... }'
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs font-mono text-[#00d2ff] focus:outline-none focus:border-[#00d2ff]"
          />
          <button
            onClick={handleImport}
            className="px-6 py-3 rounded-xl bg-[#00d2ff] hover:bg-[#38bdf8] text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg transition"
          >
            <Sparkles size={18} />
            <span>Vytvořit prezentaci ze vloženého JSONu</span>
          </button>
        </div>
      </div>
    </main>
  );
}
