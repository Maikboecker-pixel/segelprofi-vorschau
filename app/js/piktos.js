/* Piktogramme für Themen-Kacheln und Hafentypen. Linienstil in der Akzentfarbe (currentColor).
   Neues Thema: hier einen Pfad unter seiner id ergänzen. Ohne Eintrag erscheint der Anker. */

const WELLE = 'M6 56c4-3 8-3 13 0s9 3 13 0 9-3 13 0 9 3 13 0';

const THEMA = {
  ausweichen: `<path d="M8 42h18l-3 5H11zM17 40V18l8 18zM38 42h18l-3 5H41zM47 40V18l-8 18z"/><path d="M24 12c5-5 11-5 16 0M36 8l4 4-5 1"/><path d="${WELLE}"/>`,
  lichter: `<path d="M16 46h32l-5 7H21zM32 46V22"/><circle cx="32" cy="17" r="3" fill="currentColor"/><path d="M32 7v3M24 11l2 2M40 11l-2 2"/><circle cx="22" cy="40" r="3.4" fill="#2f9e5a" stroke="none"/><circle cx="42" cy="40" r="3.4" fill="#d8433b" stroke="none"/><path d="M10 14a6 6 0 1 0 6 8 5 5 0 0 1-6-8z"/>`,
  betonnung: `<path d="M24 50l3-22h10l3 22zM25.5 39h13M27 16l5-8 5 8zM27 25l5-8 5 8zM32 25v3"/><path d="${WELLE}"/>`,
  ablegen: `<path d="M6 8h52M14 8v4M50 8v4"/><path d="M24 14h16v16c0 8-4 13-8 16-4-3-8-8-8-16z"/><path d="M26 14l-6-6M38 14l6-6"/><path d="M32 50v10M28 56l4 4 4-4"/>`,
  anlegen: `<path d="M6 8h52M14 8v4M50 8v4"/><path d="M22 16h16v16c0 8-4 13-8 16-4-3-8-8-8-16z"/><path d="M30 48l12 10" stroke-dasharray="3 3"/><path d="M50 44V22M46 26l4-4 4 4"/>`,
  ankern: `<circle cx="32" cy="10" r="4"/><path d="M32 14v40M22 22h20M12 40c2 9 10 14 20 14s18-5 20-14M8 44l4-4 4 4M48 44l4-4 4 4"/>`,
  boje: `<circle cx="32" cy="36" r="10"/><circle cx="32" cy="22" r="3"/><path d="M22 36h20M30 20L12 8"/><path d="${WELLE}"/>`,
  mob: `<circle cx="32" cy="30" r="17"/><circle cx="32" cy="30" r="8"/><path d="M20 18l6 6M44 18l-6 6M20 42l6-6M44 42l-6-6"/><path d="${WELLE}"/>`,
  funk: `<rect x="20" y="18" width="20" height="38" rx="4"/><path d="M26 18V6"/><rect x="25" y="24" width="10" height="8" rx="1.5"/><path d="M26 40h8M26 46h8M46 14c3 3 3 9 0 12M51 10c5 5 5 15 0 20"/>`,
  wetter: `<path d="M19 32a8 8 0 0 1 1-16 11 11 0 0 1 21-2 8 8 0 0 1 4 18z"/><path d="M8 42h30a5 5 0 1 0-5-5M14 51h24a5 5 0 1 1-5 5"/>`,
  uebernahme: `<rect x="14" y="10" width="36" height="46" rx="4"/><rect x="24" y="6" width="16" height="8" rx="2"/><path d="M21 27l3 3 6-6M34 27h10M21 41l3 3 6-6M34 41h10"/>`,
  funkregeln: `<path d="M10 12h44v28H30l-10 9v-9H10z"/><path d="M19 21h4M19 27h4M19 33h4M28 21h17M28 27h17M28 33h11"/>`,
  kanaele: `<rect x="8" y="16" width="48" height="32" rx="5"/><text x="32" y="38" text-anchor="middle" font-family="Red Hat Display, sans-serif" font-weight="600" font-size="20" fill="currentColor" stroke="none">16</text>`,
  geraet: `<rect x="6" y="18" width="52" height="30" rx="4"/><circle cx="19" cy="33" r="7"/><path d="M19 33l3-5"/><rect x="31" y="25" width="20" height="10" rx="1.5"/><path d="M32 42h4M40 42h4M48 42h3M44 18l6-10"/>`,
  gmdss: `<rect x="26" y="20" width="12" height="12" rx="1.5"/><path d="M8 22h14v8H8zM42 22h14v8H42zM22 26h4M38 26h4M32 32v6"/><path d="M24 46c5 4 11 4 16 0M19 52c8 6 18 6 26 0"/>`,
  mayday: `<path d="M32 7l26 46H6z"/><path d="M32 23v14"/><circle cx="32" cy="44" r="2.2" fill="currentColor"/>`,
  relay: `<path d="M10 54l6-28 6 28M12 44h8M42 54l6-28 6 28M44 44h8"/><circle cx="16" cy="22" r="2.5"/><circle cx="48" cy="22" r="2.5"/><path d="M24 22h16M35 17l5 5-5 5M10 14c-3 3-3 9 0 12M54 14c3 3 3 9 0 12"/>`,
  fehlalarm: `<path d="M20 44V30a12 12 0 0 1 24 0v14l4 4H16zM28 52a4 4 0 0 0 8 0M32 14v4"/><path d="M10 10l44 44"/>`,
  panpan: `<circle cx="32" cy="32" r="23"/><path d="M27 18h10v9h9v10h-9v9H27v-9h-9V27h9z"/>`,
  securite: `<circle cx="32" cy="32" r="23"/><path d="M32 29v15"/><circle cx="32" cy="21" r="2.2" fill="currentColor"/>`,
  routine: `<path d="M6 12h32v20H20l-8 7v-7H6z"/><path d="M26 32v6h18l8 7v-7h6V20H38"/>`,
  buchstabieren: `<rect x="6" y="16" width="52" height="32" rx="5"/><text x="32" y="38" text-anchor="middle" font-family="Red Hat Display, sans-serif" font-weight="600" font-size="17" fill="currentColor" stroke="none">ABC</text>`,
  englisch: `<path d="M8 12h48v30H30l-10 9v-9H8z"/><text x="32" y="38" text-anchor="middle" font-family="Red Hat Display, sans-serif" font-weight="600" font-size="16" fill="currentColor" stroke="none" dy="-5">EN</text>`,
  abkuerzungen: `<path d="M32 16c-6-4-14-5-22-4v36c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4zM32 16v36"/>`,
  uebungen: `<rect x="24" y="6" width="16" height="30" rx="8"/><path d="M16 28a16 16 0 0 0 32 0M32 44v12M24 56h16"/>`,
  kroatien: `<path d="M14 58V6M14 9h34l-7 9 7 9H14"/><path d="M24 13h6v5h-6zM30 18h6v5h-6z" fill="currentColor" stroke="none"/><path d="M8 58h12"/>`
};

const HAFEN = {
  marina: `<path d="M3 19h18M6 19v-3M18 19v-3M11 15V4l6 10h-6"/>`,
  klein: `<path d="M3 20h18M9 20v-7h6v7M7 13h10"/>`,
  stadt: `<path d="M3 20h18M4 20v-9l5-4 5 4v9M14 20v-7h6v7"/>`,
  bucht: `<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10h8M5 15c1 3 4 5 7 5s6-2 7-5"/>`,
  boje: `<circle cx="12" cy="13" r="5"/><circle cx="12" cy="6" r="1.5"/><path d="M3 21c3-2 6-2 9 0s6 2 9 0"/>`
};

const svg = (vb, inhalt, cls) =>
  `<svg class="${cls}" viewBox="0 0 ${vb} ${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${vb > 30 ? 2.4 : 1.7}" stroke-linecap="round" stroke-linejoin="round">${inhalt}</svg>`;

export const themaPikto = id => svg(64, THEMA[id] || THEMA.ankern, 'pikto');
export const hafenPikto = typ => svg(24, HAFEN[typ] || HAFEN.klein, 'hpikto');
