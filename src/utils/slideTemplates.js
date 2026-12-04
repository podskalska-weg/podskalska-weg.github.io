import { PRESET_IMAGES } from '../data/obrazky';

export const DEFAULT_CATEGORIES = ['Vše', 'Hardware', 'Operační systémy', 'Sítě', 'Programování'];

export const SLIDE_TEMPLATE_BUTTONS = [
  { type: 'cards-3', label: '3 Karty + Analogie' },
  { type: 'comparison', label: '2 Sloupce (Vs.)' },
  { type: 'split-image', label: 'Text + Obrázek' },
  { type: 'steps-4', label: '4 Kroky procesu' },
  { type: 'big-stat', label: 'Velké číslo' },
  { type: 'summary', label: 'Tahák / Shrnutí' },
  { type: 'section', label: 'Sekční předěl' },
  { type: 'kahoot', label: 'Kahoot odkaz' },
];

export const SLIDE_LAYOUT_OPTIONS = [
  { value: 'title', label: 'Titulní slajd' },
  { value: 'section', label: 'Sekční předěl (Komponenta 01)' },
  { value: 'cards-3', label: '3 Karty s ikonami a analogií' },
  { value: 'comparison', label: 'Porovnání 2 sloupců (Vs.)' },
  { value: 'split-image', label: 'Text vlevo + Obrázek vpravo' },
  { value: 'big-stat', label: 'Velké číslo / Fakt uprostřed' },
  { value: 'steps-4', label: '4 Kroky procesu' },
  { value: 'summary', label: 'Závěrečný tahák (3 boxy)' },
  { value: 'kahoot', label: 'Kahoot! (Odkaz)' },
];

export function getSlideTemplateDefaults(templateType, newId) {
  const templates = {
    title: {
      id: newId,
      type: 'title',
      badge: 'ICT',
      icon: 'Cpu',
      title: 'Název nové kapitoly',
      subtitle: 'Podnadpis vysvětlující hlavní myšlenku této hodiny.',
    },
    section: {
      id: newId,
      type: 'section',
      badge: 'KOMPONENTA 01',
      icon: 'Layers',
      title: 'Název sekce',
      subtitle: 'Stručný popis toho, co v této části probereme.',
    },
    'cards-3': {
      id: newId,
      type: 'cards-3',
      badge: 'HLAVNÍ PRINCIP',
      title: 'Tři klíčové vlastnosti',
      analogy: 'Přirovnání: Vysvětlete pojem pomocí jednoduchého příkladu z běžného života.',
      cards: [
        { icon: 'Cpu', highlight: 'Parametr 1', title: 'První bod', text: 'Stručné a jasné vysvětlení prvního pojmu pro studenty.' },
        { icon: 'Zap', highlight: 'Parametr 2', title: 'Druhý bod', text: 'Stručné a jasné vysvětlení druhého pojmu pro studenty.' },
        { icon: 'Shield', highlight: 'Parametr 3', title: 'Třetí bod', text: 'Stručné a jasné vysvětlení třetího pojmu pro studenty.' },
      ],
    },
    comparison: {
      id: newId,
      type: 'comparison',
      badge: 'POROVNÁNÍ',
      title: 'Možnost A vs. Možnost B',
      analogy: 'Stručné shrnutí hlavního rozdílu mezi oběma přístupy.',
      left: {
        icon: 'Box',
        title: 'První varianta',
        subtitle: 'Kdy ji použít',
        points: ['První výhoda nebo vlastnost.', 'Druhá vlastnost.', 'Třetí vlastnost.'],
      },
      right: {
        icon: 'Sparkles',
        title: 'Druhá varianta',
        subtitle: 'Moderní řešení',
        points: ['Hlavní výhoda druhého řešení.', 'Vyšší rychlost nebo bezpečnost.', 'Praktický příklad využití.'],
      },
    },
    'split-image': {
      id: newId,
      type: 'split-image',
      badge: 'VIZUÁLNÍ UKÁZKA',
      title: 'Schéma zapojení a vysvětlení',
      imageUrl: PRESET_IMAGES[1]?.url || '',
      imageCaption: 'Popisek obrázku nebo schématu',
      points: [
        { icon: 'Cpu', title: 'První důležitá část', text: 'Popis toho, co studenti vidí na obrázku vpravo.' },
        { icon: 'Zap', title: 'Druhá důležitá část', text: 'Navazující vysvětlení principu fungování.' },
      ],
    },
    'big-stat': {
      id: newId,
      type: 'big-stat',
      badge: 'ZAJÍMAVÉ ČÍSLO',
      title: 'Jak rychlá je moderní technologie?',
      stat: '100 %',
      statLabel: 'podíl superpočítačů běžících na Linuxu',
      description: 'Doplňující kontext, který studentům pomůže si toto obrovské číslo představit v praxi.',
    },
    'steps-4': {
      id: newId,
      type: 'steps-4',
      badge: 'KROK ZA KROKEM',
      title: 'Jak probíhá celý proces?',
      steps: [
        { step: 'KROK 1', icon: 'Mouse', title: 'Začátek', text: 'Co se stane jako úplně první.' },
        { step: 'KROK 2', icon: 'Cpu', title: 'Zpracování', text: 'Jak na to zareaguje procesor nebo systém.' },
        { step: 'KROK 3', icon: 'HardDrive', title: 'Přenos dat', text: 'Kudy data putují dál.' },
        { step: 'KROK 4', icon: 'Monitor', title: 'Výsledek', text: 'Co uvidí uživatel na obrazovce.' },
      ],
    },
    summary: {
      id: newId,
      type: 'summary',
      badge: 'ZÁVĚREČNÉ SHRNUTÍ',
      title: 'Co si odnést z dnešní hodiny?',
      boxes: [
        { icon: 'Cpu', title: 'První oblast', items: ['Klíčový poznatek 1', 'Klíčový poznatek 2'] },
        { icon: 'Layers', title: 'Druhá oblast', items: ['Klíčový poznatek 1', 'Klíčový poznatek 2'] },
        { icon: 'CheckCircle', title: 'Třetí oblast', items: ['Klíčový poznatek 1', 'Klíčový poznatek 2'] },
      ],
    },
    kahoot: {
      id: newId,
      type: 'kahoot',
      title: 'KAHOOT! Čas na ověření znalostí',
      subtitle: 'Připravte si telefony a prověřte si, co jste si z dnešní hodiny zapamatovali.',
      kahootUrl: 'https://create.kahoot.it/',
    },
  };
  return templates[templateType] || templates['cards-3'];
}

export function mergeSlideTypeChange(activeSlide, newType, deckKahootUrl = '') {
  const defaults = getSlideTemplateDefaults(newType, activeSlide.id);
  const merged = {
    ...defaults,
    ...activeSlide,
    type: newType,
  };
  if (newType === 'cards-3' && (!Array.isArray(activeSlide.cards) || activeSlide.cards.length === 0)) {
    merged.cards = defaults.cards;
  }
  if (newType === 'comparison') {
    if (!activeSlide.left) merged.left = defaults.left;
    if (!activeSlide.right) merged.right = defaults.right;
  }
  if (newType === 'split-image' && (!Array.isArray(activeSlide.points) || activeSlide.points.length === 0)) {
    merged.points = defaults.points;
  }
  if (newType === 'steps-4' && (!Array.isArray(activeSlide.steps) || activeSlide.steps.length === 0)) {
    merged.steps = defaults.steps;
  }
  if (newType === 'summary' && (!Array.isArray(activeSlide.boxes) || activeSlide.boxes.length === 0)) {
    merged.boxes = defaults.boxes;
  }
  if (newType === 'kahoot' && !activeSlide.kahootUrl) {
    merged.kahootUrl = deckKahootUrl || defaults.kahootUrl;
  }
  return merged;
}

export function createBlankDeck() {
  const newId = 'deck-' + Date.now();
  return {
    id: newId,
    title: 'Nová výuková prezentace',
    subtitle: 'Popis tématu pro studenty střední školy.',
    category: 'Hardware',
    badge: 'ICT • Nové',
    icon: 'Sparkles',
    updatedAt: new Date().toISOString().slice(0, 10),
    kahootUrl: 'https://create.kahoot.it/',
    slides: [
      {
        id: 's-1',
        type: 'title',
        badge: 'ICT',
        icon: 'Sparkles',
        title: 'Nová výuková prezentace',
        subtitle: 'Klikněte vpravo a upravte nadpis, přidejte karty, obrázky nebo přirovnání.',
      },
      {
        id: 's-2',
        type: 'cards-3',
        badge: 'ÚVOD DO TÉMATU',
        title: 'Hlavní body dnešní hodiny',
        analogy: 'Přirovnání: Zde napište jednoduchou analogii ze života, kterou studenti ihned pochopí.',
        cards: [
          { icon: 'Cpu', highlight: 'Bod 1', title: 'První pojem', text: 'Vysvětlení prvního pojmu.' },
          { icon: 'Zap', highlight: 'Bod 2', title: 'Druhý pojem', text: 'Vysvětlení druhého pojmu.' },
          { icon: 'Shield', highlight: 'Bod 3', title: 'Třetí pojem', text: 'Vysvětlení třetího pojmu.' },
        ],
      },
      {
        id: 's-kahoot',
        type: 'kahoot',
        title: 'KAHOOT! Čas na ověření znalostí',
        subtitle: 'Připravte si telefony a prověřte si, co jste si z dnešní hodiny zapamatovali.',
        kahootUrl: 'https://create.kahoot.it/',
      },
    ],
  };
}
