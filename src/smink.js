// Allt smink, varje val med en bild så att man ser vad man ändrar
export const LIPS = ['#d4213d', '#b0122a', '#e0508a', '#ff5f98', '#f07ba8', '#ff9fb8', '#c94f63', '#b5656a', '#d98c7c', '#ff7a5c', '#f27a2a', '#8a1f3a', '#5a1026', '#7a2f8a', '#b46bff', '#3f6fe0', '#2aa6a1', '#17161a'];
export const LIDS = ['#e0508a', '#ff8fc0', '#b7a2dc', '#8a4b9c', '#5a3fc0', '#2e6fd0', '#7fc4ff', '#26a7a5', '#5fd0a0', '#3f8f5a', '#b8d84a', '#ffd94a', '#ff9a4a', '#d9a28c', '#b5602f', '#d8a93a', '#c9ced8', '#17161a'];
export const LINC = ['#17161a', '#6a3fd0', '#2e6fd0', '#22b0a8', '#3f9a55', '#ff5f98', '#d4213d', '#ffffff', '#d8a93a'];
export const BLUSH = ['#e8836f', '#e0508a', '#ff7fae', '#f27a5a', '#b8505a', '#c98b5a', '#a04070', '#b46bff'];
export const NAILS = ['#e9b8b0', '#ffffff', '#ffb0cc', '#ff5f98', '#d4213d', '#7a1528', '#ff9a4a', '#ffd94a', '#8fd98a', '#26a7a5', '#7fc4ff', '#2e6fd0', '#b46bff', '#5b2a83', '#d8a93a', '#17161a'];
export const PAINTS = { hjartan: 'Hjärtan', stjarnor: 'Stjärnor', glitter: 'Glitter', strass: 'Strass', blommor: 'Blommor', regnbage: 'Regnbåge', fjaril: 'Fjäril', katt: 'Katt', kanin: 'Kanin', tiger: 'Tiger', panda: 'Panda', sjojungfru: 'Sjöjungfru', snoflinga: 'Snöflingor', drottning: 'Drottning', fe: 'Älva', superhjalte: 'Superhjälte', pumpa: 'Pumpor', kattoga: 'Kattögon' };
export const FABN = ['cotton', 'satin', 'sequin', 'velvet', 'denim', 'leather', 'latex', 'knit', 'lace', 'fur', 'wool'];
const rent = { lipA: .25, lips: '#cf8f86', lid: null, liner: 0, blushA: 0, lash: 1, glit: 0, paint: null };
const A = (z, pre, l, f) => l.map(x => ({ id: pre + ':' + x, z, look: { ...rent, ...f(x) } }));
export const PICS = p => [
  ...A('face', 'paint', ['', ...Object.keys(PAINTS)], x => ({ paint: x || null, lipA: .5, lash: 2 })), ...A('mouth', 'lips', ['', ...LIPS], x => x ? { lips: x, lipA: .8 } : {}), ...A('eyes', 'lid', ['', ...LIDS], x => ({ lid: x || null, liner: x ? .85 : 0, lash: 2 })), ...A('eyes', 'glit', [0, 1], x => ({ lid: '#ff8fc0', glit: x, liner: .85, lash: 2 })), ...A('eyes', 'liner', [0, .5, .95], x => ({ liner: x, lash: 1 })), ...A('eyes', 'linc', LINC, x => ({ liner: .95, linc: x, lash: 1 })), ...A('eyes', 'smoky', [0, .45, .9], x => ({ smoky: x, lash: 2 })), ...A('eyes', 'lash', [0, 1, 2, 3], x => ({ lash: x })), ...A('eyes', 'brow', [0, 1, 2, 3, 4, 5], x => ({ brow: x })),
  ...A('cheek', 'blush', ['', ...BLUSH], x => x ? { blush: x, blushA: .75 } : {}), ...A('cheek', 'freckles', [0, .5, 1], x => ({ freckles: x })), ...A('nail', 'nail', NAILS, x => ({ nail: x })), ...A('ansikte', 'face', ['', 'a', 'b', 'c', 'd', 'e', 'f', 'g'], x => ({ face: x, lash: 2, lipA: .5, lips: '#d0455f' })), ...A('face', 'g', ['f', 'm'], x => x === 'm' ? { g: 'm', hair: 'kort3', lash: 0, lipA: 0 } : { lash: 2, lipA: .6, lips: '#d0455f', hair: 'vagor' }),
  ...A('tyg', 'fab', FABN, x => ({ w: { top: { i: p, fab: x, col: '#e8708c' } } })),
];
