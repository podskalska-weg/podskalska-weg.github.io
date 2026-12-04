// Automatické načtení všech souborů úkolů ze složky src/data/ukoly/
// Stačí sem přidat nový .js soubor (stažený z ukol.html) – seznam.js už není potřeba!
const ukolModules = import.meta.glob('./*.js', { eager: true });

export const INITIAL_UKOLY = Object.entries(ukolModules)
  .filter(([path]) => !path.endsWith('/index.js'))
  .sort(([a], [b]) => a.localeCompare(b, 'cs'))
  .reduce((acc, [, mod]) => {
    const ukol = mod?.default;
    if (ukol && ukol.id) {
      acc[ukol.id] = ukol;
    }
    return acc;
  }, {});

export const DEMO_UKOL = {
  id: '00-ukazka',
  nazev: 'Ukázkový úkol',
  zadani: `Stručný popis cíle úkolu.

## 1. Požadavky
[ ] První splněný bod
[ ] Druhý splněný bod`,
  tahak: `Stručný přehled k úkolu.

## Postup krok za krokem
### 1. První krok
- Otevři \`cmd\` a zadej příkaz.`,
};
