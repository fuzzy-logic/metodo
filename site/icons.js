// Metodo's own line icons: 24×24, drawn with the current text colour, decorative (aria-hidden).
// Kept as plain SVG strings so they work under the strict content policy and need no requests.
const P = {
  // paths
  business: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z"/><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5Z"/><path d="M7 21h10"/>',
  automate: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15"/><path d="M4 20v-5h5"/>',
  customers: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.7.3 4.5 2.4 4.5 5.4"/>',
  // what are you making / how far along
  digital: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  physical: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5"/><path d="M12 12v9"/>',
  service: '<path d="M3 14h3l3.5-2.5c1-.7 2.3-.5 3 .4l-3 2.1"/><path d="M6 14v6h-3"/><path d="M9.5 14.5 14 16l5.5-3c.8-.4 1.7 0 1.9.8.1.5-.1 1-.5 1.3L14 20H6"/><circle cx="15" cy="6" r="2.5"/>',
  unsure: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17.2v.1"/>',
  idea: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1v1h6v-1c0-.4.2-.8.5-1.1A6 6 0 0 0 12 3Z"/>',
  ready: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  newidea: '<path d="M3 21h18"/><path d="M5 21V10l5-4 5 4v11"/><path d="M9 21v-5h2v5"/><path d="M18 3v6M15 6h6"/>',
  selling: '<path d="M3 20h18"/><path d="M5 16l4-4 3 3 6-7"/><path d="M14 8h4v4"/>',
  steps: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="M4 5.5l1 1 1.8-2"/><path d="M4 11.5l1 1 1.8-2"/><path d="M4 17.5l1 1 1.8-2"/>',
  messy: '<path d="M3 7c4 0 5 10 9 10s4-10 9-10"/><path d="M3 17c4 0 5-10 9-10s4 10 9 10"/>',
  rules: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10"/><path d="M6 12h4a4 4 0 0 0 4-4V8"/><path d="M14 12h2"/>',
  none: '<circle cx="12" cy="12" r="8.5" stroke-dasharray="2.5 3"/>',
  some: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
  many: '<circle cx="8" cy="9" r="2.6"/><circle cx="16" cy="9" r="2.6"/><circle cx="12" cy="6" r="2.6"/><path d="M3 19c0-2.8 2.2-4.6 5-4.6M21 19c0-2.8-2.2-4.6-5-4.6M7.5 20c0-2.8 2-4.8 4.5-4.8s4.5 2 4.5 4.8"/>',
  why: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  reach: '<path d="M3 10v4h3l7 4V6L6 10Z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  grow: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  support: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="m6 6 3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18"/>',
  problem: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h7Z"/>',
  me: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
  team: '<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M2.5 20c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5"/><path d="M15 14.6c3 .1 5.5 2.2 5.5 5.4"/>',
  org: '<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h6v12h-6"/><path d="M7.5 7h3M7.5 11h3M7.5 15h3M17 13h0M17 17h0"/>',
  flow: '<rect x="2.5" y="4" width="6" height="5" rx="1"/><rect x="15.5" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M8.5 6.5h7"/><path d="M18.5 9v3.5H12V15"/>',
  info: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z"/><path d="M7 12h10M7 15.5h6"/>',
  decisions: '<path d="M12 3v18"/><path d="M12 7H5l-2 2.5L5 12h7"/><path d="M12 10h7l2 2.5-2 2.5h-7"/>',
  recurring: '<path d="M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4"/><path d="M20 12a8 8 0 0 1-14 5.3"/><path d="M6 21v-4h4"/><path d="M12 9v3.5M12 15.5v.1"/>',
  yes: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
  no: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/>',
  // lessons
  l1: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.6 2.7-6 6-6 1.4 0 2.6.4 3.6 1.1"/><path d="M16.5 13.5a2 2 0 1 1 2.8 1.8c-.4.2-.8.6-.8 1.1v.4"/><path d="M18.5 19.2v.1"/>',
  l2: '<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3"/>',
  l3: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
  l4: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M9.5 4v16"/>',
  l5: '<rect x="4" y="3" width="13" height="18" rx="2"/><path d="M8 8h5M8 12h5M8 16h3"/><path d="M15 15l5 0M18 12.5 20.5 15 18 17.5"/>',
  l6: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 5-3 14"/>',
  l7: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  l8: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5a1.8 1.8 0 0 0 2.5 2.5l5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5Z"/>',
  l9: '<path d="M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4"/><path d="M20 12a8 8 0 0 1-14 5.3"/><path d="M6 21v-4h4"/><path d="M10 10.5l1.5 1.5 3-3"/>',
  // actions and stages
  tap: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10"/><path d="M12 9.5a1.5 1.5 0 0 1 3 0V11"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V14c0 3.9-2.7 7-6.3 7-2 0-3.5-.8-4.6-2.3L4.6 15.2a1.5 1.5 0 0 1 2.3-1.9L9 15.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M8 10h8M8 13.5h5"/>',
  result: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M9.5 4v16"/><path d="m12.5 14.5 1.5 1.5 3-3"/>',
  where: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5a1.8 1.8 0 0 0 2.5 2.5l5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5Z"/>',
  brief: '<rect x="4" y="3" width="13" height="18" rx="2"/><path d="M8 8h5M8 12h5M8 16h3"/><path d="M15 15h5M18 12.5 20.5 15 18 17.5"/>',
  better: '<path d="M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4"/><path d="M20 12a8 8 0 0 1-14 5.3"/><path d="M6 21v-4h4"/><path d="M12 9v6M9 12h6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
};
// Method ids map to the lesson-style icons that suit them.
const ALIAS = { pom: 'digital', lean: 'l3', bmc: 'l4', vpc: 'why', dt: 'idea', map: 'steps', 'lean-a': 'messy', rules: 'rules',
  jtbd: 'why', journey: 'reach', aarrr: 'grow', blueprint: 'support', ia: 'info', flow: 'flow', a3: 'recurring', change: 'team', dd: 'unsure', method: 'l3', interview: 'chat' };

export function icon(name, cls = 'icon') {
  const d = P[name] || P[ALIAS[name]];
  if (!d) return '';
  return `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}
